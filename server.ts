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

    const orderId = "EGG-" + Math.floor(100000 + Math.random() * 900000);
    const timestamp = new Date().toLocaleString("en-GB", {
      timeZone: "Africa/Lagos",
      dateStyle: "medium",
      timeStyle: "short",
    }) + " (WAT)";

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
      totalAmount: data.totalAmount || "₦20,000",
      orderBump: Boolean(data.orderBump),
      orderBumpItem: data.orderBumpItem || "",
      status: "Pending",
      webhookUrl: process.env.GOOGLE_SHEETS_WEBHOOK_URL || data.webhookUrl || "",
    };

    orders.unshift(fullOrder);

    const DEFAULT_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbxtFANd2yyGhOfXHXxh65A-DozAp70xedoWjsVPDuVlIIigaYSx9vOogxgQFidRmXdB/exec";
    const webhookTarget = process.env.GOOGLE_SHEETS_WEBHOOK_URL || data.webhookUrl || DEFAULT_WEBHOOK_URL;
    let googleSheetSynced = false;

    // Asynchronously trigger Google Sheets Webhook without blocking client response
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

      // Fire fetch asynchronously so slow mobile networks never timeout waiting for Google Apps Script
      fetch(webhookTarget, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(sheetPayload),
      })
        .then(() => console.log("Google Sheets forward succeeded for order:", fullOrder.id))
        .catch((err) => console.warn("Failed to forward order to Google Sheets Webhook:", err));

      googleSheetSynced = true;
    }

    return res.status(200).json({
      success: true,
      message: "Order placed successfully!",
      orderId: fullOrder.id,
      timestamp: fullOrder.timestamp,
      order: fullOrder,
      googleSheetSynced,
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

// Helper route to export Google Apps Script code template
app.get("/api/apps-script-code", (_req, res) => {
  const code = `/**
 * GOOGLE APPS SCRIPT FOR AUTOMATIC ELECTRIC EGG COOKER ORDERS
 * 
 * Instructions:
 * 1. Open your Google Sheet.
 * 2. Click Extensions > Apps Script.
 * 3. Replace all code in Code.gs with this script.
 * 4. Click Save, then click Deploy > New deployment.
 * 5. Select type: "Web app".
 * 6. Set "Execute as": "Me".
 * 7. Set "Who has access": "Anyone".
 * 8. Click Deploy and copy your Web App URL.
 * 9. Paste the Web App URL in your landing page form / settings.
 */

function doPost(e) {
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
    
    var data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.orderId || ("EGG-" + Math.floor(100000 + Math.random() * 900000)),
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
    
    return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "error": err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput("Egg Cooker Order Receiver Webhook is Active!");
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
