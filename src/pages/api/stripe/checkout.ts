
import { NextApiRequest, NextApiResponse } from "next";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-02-24.acacia"
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const { planId, userId } = req.body;

    // Plan pricing mapping
    const planPrices = {
      niv1: "price_xxx_niveau1", // Replace with actual Stripe price ID
      niv2: "price_xxx_niveau2", // Replace with actual Stripe price ID
      pro: "price_xxx_pro"       // Replace with actual Stripe price ID
    };

    if (!planPrices[planId as keyof typeof planPrices]) {
      return res.status(400).json({ message: "Invalid plan ID" });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [
        {
          price: planPrices[planId as keyof typeof planPrices],
          quantity: 1
        }
      ],
      success_url: `${process.env.NEXTAUTH_URL}/billing?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/billing?canceled=true`,
      metadata: {
        userId: userId,
        planId: planId
      }
    });

    res.status(200).json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}