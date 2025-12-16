import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

const PADDLE_WEBHOOK_SECRET = process.env.PADDLE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const paddleSignature = request.headers.get("paddle-signature");

    if (!paddleSignature) {
      return NextResponse.json({ error: "No signature" }, { status: 401 });
    }

    const expectedSignature = crypto
      .createHmac("sha256", PADDLE_WEBHOOK_SECRET)
      .update(body)
      .digest("hex");

    if (paddleSignature !== expectedSignature) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const event = JSON.parse(body);
    
    if (event.event_type === "transaction.completed") {
      const email = event.data.customer.email;
      const priceId = event.data.items[0].price.id;
      
      let credits = 0;
      switch(priceId) {
        case "pri_01kck9dxet3fdng26zv15jaajr":
          credits = 1;
          break;
        // Add more price IDs when created in Paddle
        default:
          // Extract credits from custom data as fallback
          credits = parseInt(event.data.custom_data?.credits || "1");
      }

      const supabase = createRouteHandlerClient({ cookies });
      
      const { data: user } = await supabase
        .from("profiles")
        .select("id")
        .eq("email", email)
        .single();

      if (user) {
        await supabase
          .from("credits")
          .upsert({
            user_id: user.id,
            credits: credits
          }, {
            onConflict: "user_id"
          });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Webhook failed" }, { status: 500 });
  }
}