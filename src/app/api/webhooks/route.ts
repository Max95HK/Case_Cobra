import prisma from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = (await headers()).get("stripe-signature");

    if (!signature) {
      return new Response("Invalid signature", { status: 400 });
    }

    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );

    if (event.type === "checkout.session.completed") {
      if (!event.data.object.customer_details?.email) {
        throw new Error("Missing user email");
      }

      const session = event.data.object as Stripe.Checkout.Session;

      const { userId, orderId } = session.metadata || {
        userId: null,
        orderId: null,
      };

      if (!userId || !orderId) {
        throw new Error("Invalid request metadata");
      }

      await prisma.order.update({
        where: {
          id: orderId,
        },
        data: {
          isPaid: true,
          shippingAddress:
            session.customer_details?.address && session.customer_details?.name
              ? {
                  create: {
                    name: session.customer_details.name,
                    city: session.customer_details.address.city ?? "",
                    country: session.customer_details.address.country ?? "",
                    postalCode:
                      session.customer_details.address.postal_code ?? "",
                    street: session.customer_details.address.line1 ?? "",
                    state: session.customer_details.address.line2 ?? "",
                  },
                }
              : undefined,
          billingAddress:
            session.customer_details?.address && session.customer_details?.name
              ? {
                  create: {
                    name: session.customer_details.name,
                    city: session.customer_details.address.city ?? "",
                    country: session.customer_details.address.country ?? "",
                    postalCode:
                      session.customer_details.address.postal_code ?? "",
                    street: session.customer_details.address.line1 ?? "",
                    state: session.customer_details.address.line2 ?? "",
                  },
                }
              : undefined,
        },
      });
    }

    return NextResponse.json({ result: event, ok: true });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Something went wrong", ok: false },
      { status: 500 }
    );
  }
}
