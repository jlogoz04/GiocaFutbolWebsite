import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import Stripe from "stripe";
import corsLib from "cors";

admin.initializeApp();
const db = admin.firestore();
const stripe = new Stripe(process.env.STRIPE_SECRET || "sk_test_x", { apiVersion:"2024-06-20" } as any);
const cors = corsLib({origin:true});

export const createCheckoutSession = functions.https.onCall(async (data, context) => {
  const email = data.email;
  const cart = data.cart || [];
  const session = await stripe.checkout.sessions.create({
    mode:"payment",
    customer_email: email,
    success_url:"http://localhost:5173/success",
    cancel_url:"http://localhost:5173/cancel",
    line_items: cart.map((c:any)=>({
      quantity:c.quantity,
      price_data:{currency:"aud",unit_amount:c.priceCents,product_data:{name:c.name}}
    }))
  });
  return {url: session.url};
});

export const stripeWebhook = functions.https.onRequest((req,res)=>{
  cors(req,res,()=>{ res.send("ok"); });
});