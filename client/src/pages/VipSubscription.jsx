import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setCredentials } from "../store/authSlice";

const VipSubscription = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [selectedPlan, setSelectedPlan] = useState("monthly");
  const [step, setStep] = useState(1); // 1: Plan Selection, 2: Payment Details, 3: Confirmation
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [orderID, setOrderID] = useState("");

  const [cardDetails, setCardDetails] = useState({
    cardholderName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });

  if (!userInfo) {
    navigate("/login");
    return null;
  }

  if (userInfo.tier === "VIP") {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="glass-panel p-10 max-w-lg rounded-3xl text-center">
          <h2 className="text-3xl font-bold text-accent mb-4">Already VIP!</h2>
          <p className="text-gray-300 mb-6">
            You already have VIP access. Enjoy your premium features!
          </p>
          <button
            onClick={() => navigate("/vip")}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition"
          >
            Go to VIP Lounge
          </button>
        </div>
      </div>
    );
  }

  const plans = {
    monthly: {
      price: 9.99,
      name: "Monthly",
      billingCycle: "month",
      features: [
        "Full AI Coach Access",
        "Video Library",
        "Supplement Recommendations",
        "Custom Meal Plans",
        "Email Support",
      ],
    },
    annual: {
      price: 89.99,
      name: "Annual",
      billingCycle: "year",
      features: [
        "Everything in Monthly",
        "2 Months Free (Save 25%)",
        "Priority Support",
        "Exclusive Webinars",
        "Quarterly Consultations",
      ],
    },
  };

  const currentPlan = plans[selectedPlan];

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === "cardNumber") {
      formattedValue = value
        .replace(/\s/g, "")
        .replace(/(\d{4})/g, "$1 ")
        .trim();
    } else if (name === "expiryDate") {
      formattedValue = value
        .replace(/\D/g, "")
        .replace(/(\d{2})(\d{2})/, "$1/$2");
    } else if (name === "cvv") {
      formattedValue = value.replace(/\D/g, "").slice(0, 3);
    }

    setCardDetails((prev) => ({ ...prev, [name]: formattedValue }));
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Validate card details
      if (
        !cardDetails.cardholderName ||
        !cardDetails.cardNumber ||
        !cardDetails.expiryDate ||
        !cardDetails.cvv
      ) {
        throw new Error("Please fill in all payment details");
      }

      const res = await fetch("/api/vip/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userInfo.token}`,
        },
        body: JSON.stringify({
          planType: selectedPlan === "monthly" ? "Monthly" : "Annual",
          cardNumber: cardDetails.cardNumber.replace(/\s/g, "").slice(-4),
          cardholderName: cardDetails.cardholderName,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Payment failed");
      }

      const data = await res.json();
      setOrderID(data.orderId);

      // Update user info to VIP
      const updatedUserInfo = { ...userInfo, tier: "VIP" };
      dispatch(setCredentials(updatedUserInfo));

      setStep(3);
    } catch (err) {
      setError(err.message || "Payment processing failed");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 container mx-auto p-6 max-w-6xl overflow-y-auto">
      <header className="mb-8 mt-4 text-center">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500">
          Upgrade to VIP Elite
        </h1>
        <p className="text-gray-400 mt-2">
          Unlock premium features and transform your fitness journey
        </p>
      </header>

      {/* Progress Steps */}
      <div className="flex justify-center gap-8 mb-12">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition ${
                s <= step
                  ? "bg-red-500 text-white"
                  : "bg-gray-700 text-gray-400"
              }`}
            >
              {s === 3 && step >= 3 ? "✓" : s}
            </div>
            <span className="ml-2 text-sm">
              {s === 1 ? "Select Plan" : s === 2 ? "Payment" : "Confirmation"}
            </span>
            {s < 3 && <div className="w-8 h-px bg-gray-600 ml-8"></div>}
          </div>
        ))}
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-900/20 border border-red-500 rounded-lg text-red-400">
          {error}
        </div>
      )}

      {/* STEP 1: Plan Selection */}
      {step === 1 && (
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {Object.entries(plans).map(([key, plan]) => (
            <div
              key={key}
              onClick={() => setSelectedPlan(key)}
              className={`glass-panel p-8 rounded-xl cursor-pointer transition transform hover:scale-105 ${
                selectedPlan === key
                  ? "ring-2 ring-yellow-500 border-yellow-500/30"
                  : "border border-gray-600/30"
              }`}
            >
              {key === "annual" && (
                <div className="mb-3 inline-block px-3 py-1 bg-green-900/30 text-green-400 text-xs font-bold rounded">
                  SAVE 25%
                </div>
              )}
              <h3 className="text-2xl font-bold text-white mb-2">
                {plan.name}
              </h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-accent">
                  ${plan.price}
                </span>
                <span className="text-gray-400 ml-2">/</span>
                <span className="text-gray-400 ml-2">{plan.billingCycle}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-300">
                    <span className="w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center mr-3 text-xs text-yellow-400">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-lg font-bold transition ${
                  selectedPlan === key
                    ? "bg-yellow-500 text-black hover:bg-yellow-600"
                    : "bg-gray-700 text-white hover:bg-gray-600"
                }`}
              >
                {selectedPlan === key ? "Selected" : "Select Plan"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* STEP 2: Payment Details */}
      {step === 2 && (
        <div className="glass-panel p-8 rounded-xl max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl font-bold mb-6">Payment Details</h2>
          <form onSubmit={handlePayment} className="space-y-6">
            {/* Order Summary */}
            <div className="bg-gray-800/50 p-4 rounded-lg mb-6 border border-gray-700/50">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-400">Plan:</span>
                <span className="font-bold">{currentPlan.name}</span>
              </div>
              <div className="flex justify-between items-center text-lg font-bold border-t border-gray-700 pt-2 mt-2">
                <span>Total:</span>
                <span className="text-accent">${currentPlan.price}</span>
              </div>
            </div>

            {/* Cardholder Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Cardholder Name
              </label>
              <input
                type="text"
                name="cardholderName"
                value={cardDetails.cardholderName}
                onChange={handleCardChange}
                placeholder="John Doe"
                className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
            </div>

            {/* Card Number */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Card Number
              </label>
              <input
                type="text"
                name="cardNumber"
                value={cardDetails.cardNumber}
                onChange={handleCardChange}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
                className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
            </div>

            {/* Expiry & CVV */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Expiry Date
                </label>
                <input
                  type="text"
                  name="expiryDate"
                  value={cardDetails.expiryDate}
                  onChange={handleCardChange}
                  placeholder="MM/YY"
                  maxLength="5"
                  className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  CVV
                </label>
                <input
                  type="text"
                  name="cvv"
                  value={cardDetails.cvv}
                  onChange={handleCardChange}
                  placeholder="123"
                  maxLength="3"
                  className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  required
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-lg transition disabled:opacity-50"
              >
                {loading ? "Processing..." : `Pay $${currentPlan.price}`}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* STEP 3: Confirmation */}
      {step === 3 && (
        <div className="glass-panel p-10 rounded-xl max-w-2xl mx-auto text-center mb-8 border border-green-500/30">
          <div className="mb-6 text-6xl">✓</div>
          <h2 className="text-3xl font-bold text-green-400 mb-2">
            Welcome to VIP Elite!
          </h2>
          <p className="text-gray-300 mb-4">
            Your subscription has been activated successfully.
          </p>
          <div className="bg-gray-800/50 p-4 rounded-lg mb-6">
            <p className="text-sm text-gray-400">
              Order ID: <span className="text-white font-mono">{orderID}</span>
            </p>
          </div>

          <div className="space-y-3 mb-8">
            <p className="text-gray-300">✓ Instant access to AI Coach</p>
            <p className="text-gray-300">✓ Premium video library unlocked</p>
            <p className="text-gray-300">
              ✓ Custom supplement recommendations active
            </p>
          </div>

          <button
            onClick={() => navigate("/vip")}
            className="px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-lg transition"
          >
            Enter VIP Lounge
          </button>
        </div>
      )}

      {/* CTA Button */}
      {step === 1 && (
        <div className="flex justify-center">
          <button
            onClick={() => setStep(2)}
            className="px-10 py-4 bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold rounded-lg text-lg hover:scale-105 transition transform shadow-[0_0_20px_rgba(245,158,11,0.4)]"
          >
            Continue to Payment
          </button>
        </div>
      )}
    </div>
  );
};

export default VipSubscription;
