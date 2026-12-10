import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

interface OrderPayload {
  id?: string;
  timestamp?: string;
  name: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  address: string;
  state: string;
  city: string;
  quantity: number | string;
  packageTitle?: string;
  totalAmount?: number | string;
  orderBump?: boolean;
  orderBumpItem?: string;
  status?: string;
  webhookUrl?: string;
}

const app = express();
app.use(express.json());

// In-memory order store (persists during server lifetime)
const orders: Required<OrderPayload>[] = [];

const processedOrderIds = new Set<string>();

function formatNigerianPhone(rawPhone: string): string {
  const digits = rawPhone.replace(/[^0-9]/g, "");
  if (!digits) return "";
  if (digits.startsWith("2340") && digits.length >= 14) {
    return "234" + digits.slice(4);
  }
  if (digits.startsWith("234") && digits.length >= 13) {
    return digits;
  }
  if (digits.startsWith("0") && digits.length >= 10) {
    return "234" + digits.slice(1);
  }
  if (digits.length === 10 && /^[789]/.test(digits)) {
    return "234" + digits;
  }
  return digits;
}

function sendKudiSmsConfirmation(order: Required<OrderPayload>): boolean {
  const token = process.env.KUDISMS_TOKEN?.trim();
  if (!token) {
    return false;
  }

  const recipient = formatNigerianPhone(order.phone || order.whatsapp);
  if (!recipient || recipient.length < 10) {
    console.warn("KudiSMS skipped: invalid recipient phone for order:", order.id);
    return false;
  }

  const senderID = (process.env.KUDISMS_SENDER_ID || "EGG COOKER").trim();
  const gateway = (process.env.KUDISMS_GATEWAY || "2").trim();
  const firstName = order.name.split(/\s+/)[0] || "Customer";
  const smsAmount = String(order.totalAmount).replace(/₦/g, "NGN ");
  const message = `Hello ${firstName}, your EGG COOKER order ${order.id} (${order.packageTitle} - ${smsAmount}, Free Delivery & Pay on Delivery) is confirmed. Our dispatch rider will call you before delivery. Questions? Call/Chat: 07025669554.`;

  fetch("https://my.kudisms.net/api/sms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      token,
      senderID,
      recipients: recipient,
      message,
      gateway,
    }),
    signal: AbortSignal.timeout(10000),
  })
    .then(async (res) => {
      const body = await res.json().catch(() => ({}));
      if (res.ok && body?.status === "success") {
        console.log("KudiSMS confirmation sent for order:", order.id, JSON.stringify(body));
      } else {
        console.warn("KudiSMS response warning for order:", order.id, body?.msg || res.status);
      }
    })
    .catch((err) => console.warn("KudiSMS request error for order:", order.id, err?.message || err));

  return true;
}

// API Endpoint to process and record orders
app.post("/api/orders", async (req, res) => {
  try {
    const data: OrderPayload = req.body;

    if (!data.name || !data.phone || !data.address || !data.state || !data.city) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields (Name, Phone, Address, State, City).",
      });
    }

    const orderId = data.id || ("EGG-" + Math.floor(100000 + Math.random() * 900000));

    // Deduplicate against duplicate server requests
    if (processedOrderIds.has(orderId)) {
      console.warn("Duplicate order submission suppressed for orderId:", orderId);
      const existing = orders.find(o => o.id === orderId);
      return res.status(200).json({
        success: true,
        message: "Order already recorded.",
        orderId: orderId,
        timestamp: existing?.timestamp || new Date().toLocaleString(),
        order: existing || data,
        googleSheetSynced: true,
      });
    }

    processedOrderIds.add(orderId);

    const timestamp = data.timestamp || (new Date().toLocaleString("en-GB", {
      timeZone: "Africa/Lagos",
      dateStyle: "medium",
      timeStyle: "short",
    }) + " (WAT)");

    const fullOrder: Required<OrderPayload> = {
      id: orderId,
      timestamp,
      name: String(data.name).trim(),
      phone: String(data.phone).trim(),
      whatsapp: data.whatsapp ? String(data.whatsapp).trim() : String(data.phone).trim(),
      email: data.email ? String(data.email).trim() : "",
      address: String(data.address).trim(),
      state: String(data.state).trim(),
      city: String(data.city).trim(),
      quantity: data.quantity || 1,
      packageTitle: data.packageTitle || "Standard Package",
      totalAmount: data.totalAmount || "₦45,000",
      orderBump: Boolean(data.orderBump),
      orderBumpItem: data.orderBumpItem || "",
      status: "Pending",
      webhookUrl: process.env.GOOGLE_SHEETS_WEBHOOK_URL || data.webhookUrl || "",
    };

    orders.unshift(fullOrder);

    const DEFAULT_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbxtFANd2yyGhOfXHXxh65A-DozAp70xedoWjsVPDuVlIIigaYSx9vOogxgQFidRmXdB/exec";
    const webhookTarget = process.env.GOOGLE_SHEETS_WEBHOOK_URL || data.webhookUrl || DEFAULT_WEBHOOK_URL;
    let googleSheetSynced = false;

    // Send EXACTLY ONE POST request to Google Sheets Webhook asynchronously
    if (webhookTarget && webhookTarget.startsWith("http")) {
      const sheetPayload = {
        orderId: fullOrder.id,
        timestamp: fullOrder.timestamp,
        name: fullOrder.name,
        phone: fullOrder.phone,
        whatsapp: fullOrder.whatsapp,
        email: fullOrder.email,
        state: fullOrder.state,
        city: fullOrder.city,
        address: fullOrder.address,
        quantity: fullOrder.quantity,
        packageTitle: fullOrder.packageTitle,
        totalAmount: fullOrder.totalAmount,
        orderBump: fullOrder.orderBump ? "Yes" : "No",
        status: fullOrder.status,
      };

      const queryParams = new URLSearchParams({
        orderId: fullOrder.id,
        timestamp: fullOrder.timestamp,
        name: fullOrder.name,
        phone: fullOrder.phone,
        whatsapp: fullOrder.whatsapp,
        email: fullOrder.email,
        state: fullOrder.state,
        city: fullOrder.city,
        address: fullOrder.address,
        quantity: String(fullOrder.quantity),
        packageTitle: fullOrder.packageTitle,
        totalAmount: String(fullOrder.totalAmount),
        orderBump: fullOrder.orderBump ? "Yes" : "No",
        status: fullOrder.status,
      }).toString();

      const targetUrlWithParams = webhookTarget.includes("?")
        ? `${webhookTarget}&${queryParams}`
        : `${webhookTarget}?${queryParams}`;

      fetch(targetUrlWithParams, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(sheetPayload),
      })
        .then(() => console.log("Google Sheets single POST forward succeeded for order:", fullOrder.id))
        .catch((err) => console.warn("Google Sheets POST forward error:", err));

      googleSheetSynced = true;
    }

    // Send instant customer confirmation SMS via KudiSMS once per unique order
    const smsQueued = sendKudiSmsConfirmation(fullOrder);

    return res.status(200).json({
      success: true,
      message: "Order placed successfully!",
      orderId: fullOrder.id,
      timestamp: fullOrder.timestamp,
      order: fullOrder,
      googleSheetSynced,
      smsQueued,
    });
  } catch (error) {
    console.error("Order error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error processing order.",
    });
  }
});

// GET endpoint to fetch order history
app.get("/api/orders", (_req, res) => {
  res.json({
    success: true,
    total: orders.length,
    orders,
  });
});

// DELETE endpoint to remove an order from server memory
app.delete("/api/orders/:id", (req, res) => {
  const targetId = String(req.params.id || "").trim();
  const initialLen = orders.length;
  for (let i = orders.length - 1; i >= 0; i--) {
    if (orders[i].id === targetId) {
      orders.splice(i, 1);
    }
  }
  processedOrderIds.delete(targetId);
  res.json({
    success: true,
    deleted: orders.length < initialLen,
    orderId: targetId,
  });
});

// Helper route to export Google Apps Script code template (2-way sync)
app.get("/api/apps-script-code", (_req, res) => {
  const code = `/**
 * GOOGLE APPS SCRIPT (2-WAY SYNC) FOR AUTOMATIC ELECTRIC EGG COOKER ORDERS
 *
 * Instructions:
 * 1. Open your Google Sheet.
 * 2. Click Extensions > Apps Script.
 * 3. Replace all code in Code.gs with this script and click Save.
 * 4. Click Deploy > Manage deployments > Edit (pencil icon) > Version: "New version" > Deploy.
 *    (Make sure "Execute as": "Me" and "Who has access": "Anyone".)
 */

function handleRequest(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Ensure Header Row exists
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Order ID",
        "Timestamp",
        "Name",
        "Phone",
        "WhatsApp",
        "Email",
        "State",
        "City",
        "Address",
        "Quantity",
        "Package Title",
        "Total Amount",
        "Order Bump",
        "Status"
      ]);
      sheet.getRange(1, 1, 1, 14).setFontWeight("bold").setBackground("#FFF3E0");
    }

    var data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = (e && e.parameter) ? e.parameter : {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    var action = String(data.action || (e && e.parameter && e.parameter.action) || "").toLowerCase();

    // 1. LIST active orders in Google Sheet (used by /sheet 2-way sync)
    if (action === "list") {
      var lastRow = sheet.getLastRow();
      var rows = [];
      if (lastRow > 1) {
        var values = sheet.getRange(2, 1, lastRow - 1, 14).getValues();
        for (var i = 0; i < values.length; i++) {
          var oid = String(values[i][0] || "").trim();
          if (oid) {
            rows.push({
              orderId: oid,
              status: String(values[i][13] || "Pending").trim()
            });
          }
        }
      }
      return ContentService.createTextOutput(JSON.stringify({
        result: "ok",
        orders: rows
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // 2. DELETE an order row when deleted from /sheet
    if (action === "delete") {
      var delId = String(data.orderId || (e && e.parameter && e.parameter.orderId) || "").trim();
      var deleted = false;
      if (delId && sheet.getLastRow() > 1) {
        var idCol = sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues();
        for (var d = idCol.length - 1; d >= 0; d--) {
          if (String(idCol[d][0]).trim() === delId) {
            sheet.deleteRow(d + 2);
            deleted = true;
          }
        }
      }
      return ContentService.createTextOutput(JSON.stringify({
        result: "ok",
        deleted: deleted
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // 3. UPDATE status when changed in /sheet
    if (action === "updatestatus") {
      var updId = String(data.orderId || (e && e.parameter && e.parameter.orderId) || "").trim();
      var nextStatus = String(data.status || (e && e.parameter && e.parameter.status) || "").trim();
      var updated = false;
      if (updId && nextStatus && sheet.getLastRow() > 1) {
        var ids = sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues();
        for (var u = 0; u < ids.length; u++) {
          if (String(ids[u][0]).trim() === updId) {
            sheet.getRange(u + 2, 14).setValue(nextStatus);
            updated = true;
          }
        }
      }
      return ContentService.createTextOutput(JSON.stringify({
        result: "ok",
        updated: updated
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // 4. CREATE / append new order
    if (!data.name && !data.phone && !data.orderId) {
      return ContentService.createTextOutput(JSON.stringify({ result: "ignored_empty" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var targetOrderId = String(data.orderId || "");
    if (targetOrderId) {
      var curLastRow = sheet.getLastRow();
      if (curLastRow > 1) {
        var existingIds = sheet.getRange(2, 1, curLastRow - 1, 1).getValues();
        for (var k = 0; k < existingIds.length; k++) {
          if (String(existingIds[k][0]) === targetOrderId) {
            return ContentService.createTextOutput(JSON.stringify({ result: "already_exists" }))
              .setMimeType(ContentService.MimeType.JSON);
          }
        }
      }
    }

    sheet.appendRow([
      targetOrderId || ("EGG-" + Math.floor(100000 + Math.random() * 900000)),
      data.timestamp || new Date().toLocaleString(),
      data.name || "",
      "'" + (data.phone || ""),
      "'" + (data.whatsapp || data.phone || ""),
      data.email || "",
      data.state || "",
      data.city || "",
      data.address || "",
      data.quantity || 1,
      data.packageTitle || "Standard",
      data.totalAmount || "",
      data.orderBump || "No",
      data.status || "Pending"
    ]);

    return ContentService.createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ result: "error", error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  return handleRequest(e);
}

function doGet(e) {
  return handleRequest(e);
}
`;
  res.setHeader("Content-Type", "text/plain");
  res.send(code);
});

async function startServer() {
  const PORT = 3000;

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
