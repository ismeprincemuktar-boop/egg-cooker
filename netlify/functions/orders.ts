interface OrderPayload {
  id?: string;
  timestamp?: string;
  name?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  state?: string;
  city?: string;
  quantity?: number | string;
  packageTitle?: string;
  totalAmount?: number | string;
  orderBump?: boolean;
  orderBumpItem?: string;
  status?: string;
  webhookUrl?: string;
}

interface NetlifyEvent {
  httpMethod: string;
  body: string | null;
}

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

function cleanEnv(value: string | undefined, fallback = ""): string {
  const cleaned = (value || "").trim().replace(/^["']+|["']+$/g, "").trim();
  return cleaned || fallback;
}

export async function handler(event: NetlifyEvent) {
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }

  const token = cleanEnv(process.env.KUDISMS_TOKEN);
  const senderID = cleanEnv(process.env.KUDISMS_SENDER_ID, "EGG COOKER");
  const gateway = cleanEnv(process.env.KUDISMS_GATEWAY, "2");

  if (event.httpMethod === "GET") {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        runtime: "netlify-function",
        kudismsConfigured: Boolean(token),
        senderId: senderID,
        gateway,
        googleSheetConfigured: true,
      }),
    };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ success: false, message: "Method Not Allowed" }),
    };
  }

  try {
    const data: OrderPayload = event.body ? JSON.parse(event.body) : {};

    if (!data.name || !data.phone || !data.address || !data.state || !data.city) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          success: false,
          message: "Please fill in all required fields (Name, Phone, Address, State, City).",
        }),
      };
    }

    const orderId = data.id || "EGG-" + Math.floor(100000 + Math.random() * 900000);
    const timestamp =
      data.timestamp ||
      new Date().toLocaleString("en-GB", {
        timeZone: "Africa/Lagos",
        dateStyle: "medium",
        timeStyle: "short",
      }) + " (WAT)";

    const fullOrder = {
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
      packageTitle: data.packageTitle || "1 Egg Cooker",
      totalAmount: data.totalAmount || "₦45,000",
      orderBump: Boolean(data.orderBump),
      orderBumpItem: data.orderBumpItem || "",
      status: "Pending",
    };

    const DEFAULT_WEBHOOK_URL =
      "https://script.google.com/macros/s/AKfycbxtFANd2yyGhOfXHXxh65A-DozAp70xedoWjsVPDuVlIIigaYSx9vOogxgQFidRmXdB/exec";
    const webhookTarget =
      cleanEnv(process.env.GOOGLE_SHEETS_WEBHOOK_URL) || data.webhookUrl || DEFAULT_WEBHOOK_URL;

    let googleSheetSynced = false;
    let smsSent = false;
    let smsStatusMsg = token ? "pending" : "KUDISMS_TOKEN not found in Netlify Functions env";

    const tasks: Promise<void>[] = [];

    // 1. Forward order to Google Sheets Webhook (non-blocking if slow)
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

      tasks.push(
        fetch(targetUrlWithParams, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(sheetPayload),
          signal: AbortSignal.timeout(4500),
        })
          .then((res) => {
            googleSheetSynced = res.ok;
          })
          .catch((err) => {
            console.warn("Google Sheets forward error:", err);
          })
      );
    }

    // 2. Send KudiSMS confirmation (awaited before serverless function exits)
    const recipient = formatNigerianPhone(fullOrder.phone || fullOrder.whatsapp);

    if (token && recipient.length >= 10) {
      const firstName = fullOrder.name.split(/\s+/)[0] || "Customer";
      const smsAmount = String(fullOrder.totalAmount).replace(/₦/g, "NGN ");
      const message = `Hello ${firstName}, your EGG COOKER order ${fullOrder.id} (${fullOrder.packageTitle} - ${smsAmount}, Free Delivery & Pay on Delivery) is confirmed. Our dispatch rider will call you before delivery. Questions? Call/Chat: 07025669554.`;

      tasks.push(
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
          signal: AbortSignal.timeout(7000),
        })
          .then(async (res) => {
            const rawText = await res.text().catch(() => "");
            let body: { status?: string; msg?: string; error_code?: string } = {};
            try {
              body = rawText ? JSON.parse(rawText) : {};
            } catch {
              body = { msg: rawText.slice(0, 120) };
            }

            if (res.ok && body?.status === "success") {
              smsSent = true;
              smsStatusMsg = "sent";
              console.log("KudiSMS confirmation sent:", fullOrder.id, recipient, rawText);
            } else {
              smsStatusMsg = body?.error_code
                ? `${body.error_code}: ${body.msg || "KudiSMS error"}`
                : body?.msg || `http_${res.status}`;
              console.warn("KudiSMS warning:", fullOrder.id, smsStatusMsg, rawText);
            }
          })
          .catch((err: unknown) => {
            smsStatusMsg = err instanceof Error ? err.message : "network_error";
            console.warn("KudiSMS request error:", fullOrder.id, smsStatusMsg);
          })
      );
    } else if (!token) {
      console.warn("KUDISMS_TOKEN is not set in Netlify Functions environment.");
    }

    await Promise.allSettled(tasks);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        message: "Order placed successfully!",
        orderId: fullOrder.id,
        timestamp: fullOrder.timestamp,
        order: fullOrder,
        googleSheetSynced,
        smsQueued: smsSent,
        smsStatus: smsStatusMsg,
      }),
    };
  } catch (error) {
    console.error("Netlify order function error:", error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        message: "Server error processing order.",
      }),
    };
  }
}
