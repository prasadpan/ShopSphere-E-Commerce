const { Cashfree, CFEnvironment } = require("cashfree-pg");
const Order = require("../models/Order");
const { sendOrderConfirmationEmail } = require("../utils/sendEmail");

// Cashfree SDK Configuration (cashfree-pg v6+ uses an instance)
const cashfree = new Cashfree(
  process.env.CASHFREE_ENV === "PRODUCTION"
    ? CFEnvironment.PRODUCTION
    : CFEnvironment.SANDBOX,
  process.env.CASHFREE_CLIENT_ID,
  process.env.CASHFREE_CLIENT_SECRET
);

// 1. CREATE CASHFREE PAYMENT ORDER
const createPaymentOrder = async (req, res) => {
  try {
    const { amount, customer } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Valid order amount is required",
      });
    }

    const cfOrderId = `order_${Date.now()}`;

    const request = {
      order_amount: Number(amount),
      order_currency: "INR",
      order_id: cfOrderId,
      customer_details: {
        customer_id: String(req.user.userId),
        customer_name: customer?.fullName || "ShopSphere Customer",
        customer_email: customer?.email || "customer@example.com",
        customer_phone: customer?.phone || "9999999999",
      },
      order_meta: {
        return_url: `${process.env.CLIENT_URL || "http://localhost:5173"}/order-success?order_id={order_id}`,
      },
    };

    const response = await cashfree.PGCreateOrder(request);

    return res.status(200).json({
      success: true,
      payment_session_id: response.data.payment_session_id,
      order_id: response.data.order_id,
    });
  } catch (error) {
    console.error(
      "Create Cashfree Order Error:",
      error.response?.data || error.message
    );
    return res.status(500).json({
      success: false,
      message: "Failed to initiate Cashfree payment",
    });
  }
};

// 2. VERIFY PAYMENT & SAVE ORDER IN MONGODB
const verifyPayment = async (req, res) => {
  try {
    const { cfOrderId, orderData } = req.body;

    if (!cfOrderId || !orderData) {
      return res.status(400).json({
        success: false,
        message: "cfOrderId and orderData are required",
      });
    }

    const response = await cashfree.PGOrderFetchPayments(cfOrderId);
    const payments = response.data || [];

    const successfulPayment = payments.find(
      (p) => p.payment_status === "SUCCESS"
    );

    if (!successfulPayment) {
      return res.status(400).json({
        success: false,
        message: "Payment not completed or failed",
      });
    }

    const order = await Order.create({
      user: req.user.userId,
      orderItems: orderData.orderItems,
      shippingAddress: orderData.shippingAddress,
      paymentMethod: "Online Payment",
      totalAmount: orderData.totalAmount,
      isPaid: true,
      paidAt: new Date(),
      paymentResult: {
        cfOrderId,
        cfPaymentId: String(successfulPayment.cf_payment_id),
        status: successfulPayment.payment_status,
      },
    });

    try {
      await sendOrderConfirmationEmail(order);
    } catch (emailError) {
      console.error("Order Confirmation Email Error:", emailError.message);
    }

    return res.status(201).json({
      success: true,
      message: "Payment verified and order placed successfully",
      order,
    });
  } catch (error) {
    console.error(
      "Verify Cashfree Payment Error:",
      error.response?.data || error.message
    );
    return res.status(500).json({
      success: false,
      message: "Payment verification failed",
    });
  }
};

module.exports = {
  createPaymentOrder,
  verifyPayment,
};