
import Stripe from "stripe";
import Order from "../models/Order.model.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSessionController = async (req, res) => {
  const { items, email } = req.body;

  try {
    console.log("REQ BODY:", req.body);

    const order = await Order.create({
      items,
      email,
      paymentStatus: "pending",
      transactionId: "",
    });

    console.log("ORDER CREATED:", order);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: email,
      line_items: items.map((item) => ({
        price_data: {
          currency: "inr",
          product_data: { name: item.name },
          unit_amount: item.price * 100,
        },
        quantity: item.quantity,
      })),
      success_url:
        "http://localhost:5173/success?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: "http://localhost:5173/cancel",
      metadata: {
        orderId: order._id.toString(),
      },
    });

    res.json({ url: session.url });
  } catch (err) {
    console.log("CREATE CHECKOUT ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};
