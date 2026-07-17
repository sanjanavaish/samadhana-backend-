const Razorpay = require("razorpay");
const crypto = require("crypto");
const donationController = require("./donation.controller");

const RAZORPAY_WEBHOOK_SECRET = process.env.RAZORPAY_WEBHOOK_SECRET;
if (!RAZORPAY_WEBHOOK_SECRET) {
  console.error(
    "RAZORPAY_WEBHOOK_SECRET is not defined in environment variables"
  );
}

console.log(
  "RAZORPAY_KEY_ID:",
  process.env.RAZORPAY_KEY_ID ? "DEFINED" : "UNDEFINED"
);
console.log(
  "RAZORPAY_KEY_SECRET:",
  process.env.RAZORPAY_KEY_SECRET ? "DEFINED" : "UNDEFINED"
);

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

exports.createOrder = async (req, res, next) => {
  try {
    const { amount, currency = "INR" } = req.body;
    const options = {
      amount: amount * 100, // amount in paise
      currency,
      receipt: `receipt_order_${Date.now()}`,
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (err) {
    next(err);
  }
};

exports.razorpayWebhook = async (req, res) => {
  const signature = req.headers["x-razorpay-signature"];
  const body = req.body;
  let payload;
  try {
    payload = JSON.parse(body.toString());
  } catch (e) {
    return res.status(400).send("Invalid JSON");
  }

  const expectedSignature = crypto
    .createHmac("sha256", RAZORPAY_WEBHOOK_SECRET)
    .update(body)
    .digest("hex");

  if (signature !== expectedSignature) {
    return res.status(400).send("Invalid signature");
  }

  if (payload.event === "payment.captured") {
    const payment = payload.payload.payment.entity;
    const email = payment.email;
    const name =
      payment.notes && payment.notes.name ? payment.notes.name : "Donor";
    const amount = payment.amount / 100;
    const paymentId = payment.id;
    const orderId = payment.order_id;

    try {
      await donationController.sendReceipt(
        { body: { email, name, amount, paymentId, orderId } },
        { status: () => ({ json: () => {} }) }
      );
    } catch (err) {
      console.error("Error sending receipt:", err);
    }
  }

  res.status(200).send("Webhook received");
};
