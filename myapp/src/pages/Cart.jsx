import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { Trash2, Plus, Minus, CreditCard, Loader } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function Cart() {
    const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [paymentMode, setPaymentMode] = useState("COD"); // COD | ONLINE

    const [processing, setProcessing] = useState(false);
    const [onlineLoading, setOnlineLoading] = useState(false);

    /* ---------------- COD ORDER ---------------- */
    const placeCODOrder = async () => {
  if (!currentUser) {
    navigate("/login");
    return;
  }

  try {
    console.log("Creating COD order...");

    // Create order in Firestore
    const orderData = {
      userId: currentUser.uid,
      userEmail: currentUser.email,
      items: cartItems,
      total: cartTotal,
      paymentMode: "COD",
      status: "Pending",
      createdAt: serverTimestamp(),
    };

    const docRef = await addDoc(collection(db, "orders"), orderData);
    console.log("Order created with ID:", docRef.id);

    // Clear cart (if your clearCart is synchronous, remove await)
    clearCart();

    // Navigate to MyOrders
    navigate("/my-orders");

  } catch (error) {
    console.error("COD order failed:", error);
    alert("Failed to place COD order. Check console for details.");
  }
};


    /* ---------------- RAZORPAY ---------------- */
    const loadRazorpay = () => {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handleOnlinePayment = async () => {
        if (!currentUser || loading) return;

        setOnlineLoading(true);
        const loaded = await loadRazorpay();

        if (!loaded) {
            alert("Razorpay failed to load");
            setOnlineLoading(false);
            return;
        }

        const options = {
            key: "rzp_test_Rw5fpg5eOZRbd8",
            amount: Math.round(cartTotal * 100),
            currency: "INR",
            name: "ShopFire",
            description: "Order Payment",

            handler: async (response) => {
                try {
                    await addDoc(collection(db, "orders"), {
                        userId: currentUser.uid,
                        userEmail: currentUser.email,
                        items: cartItems,
                        total: cartTotal,
                        paymentMode: "ONLINE",
                        paymentId: response.razorpay_payment_id,
                        status: "Paid",
                        createdAt: serverTimestamp(),
                    });

                    await clearCart();
                    setOnlineLoading(false);
                    navigate("/my-orders");

                } catch (error) {
                    alert("Payment success but order failed");
                    setOnlineLoading(false);
                }
            },

            modal: {
                ondismiss: () => setOnlineLoading(false),
            },
        };

        const rzp = new window.Razorpay(options);

        rzp.on("payment.failed", () => {
            alert("Payment failed. Try COD.");
            setOnlineLoading(false);
        });

        rzp.open();
    };

    /* ---------------- CHECKOUT ---------------- */
    const handleCheckout = () => {
        if (paymentMode === "COD") {
            placeCODOrder();
        } else {
            handleOnlinePayment();
        }
    };

    /* ---------------- EMPTY CART ---------------- */
    if (cartItems.length === 0) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold">Your cart is empty</h2>
                <Link to="/shop" className="text-indigo-600">
                    Start Shopping →
                </Link>
            </div>
        );
    }

    /* ---------------- UI ---------------- */
    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

            <div className="bg-white rounded-xl shadow border">
                <ul className="divide-y">
                    {cartItems.map((item) => (
                        <li key={item.id} className="p-6 flex gap-6 items-center">
                            <img src={item.image} alt={item.name} className="w-24 h-24 rounded object-cover" />

                            <div className="flex-1">
                                <h3 className="font-semibold">{item.name}</h3>
                                <p className="text-gray-500">₹{item.price}</p>
                            </div>

                            <div className="flex items-center gap-3">
                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                    <Minus size={16} />
                                </button>
                                <span>{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                    <Plus size={16} />
                                </button>
                            </div>

                            <button onClick={() => removeFromCart(item.id)}>
                                <Trash2 className="text-red-500" />
                            </button>
                        </li>
                    ))}
                </ul>

                <div className="bg-gray-50 p-6">
                    {/* PAYMENT MODE */}
                    <div className="mb-4">
                        <label className="block">
                            <input type="radio" checked={paymentMode === "COD"} onChange={() => setPaymentMode("COD")} />
                            <span className="ml-2">Cash on Delivery</span>
                        </label>

                        <label className="block mt-2">
                            <input type="radio" checked={paymentMode === "ONLINE"} onChange={() => setPaymentMode("ONLINE")} />
                            <span className="ml-2">Online Payment</span>
                        </label>
                    </div>

                    <div className="flex justify-between mb-4 font-semibold">
                        <span>Total</span>
                        <span>₹{cartTotal}</span>
                    </div>

                    <button
                        type="button"
                        onClick={handleCheckout}
                        disabled={(paymentMode === "ONLINE" && onlineLoading) || (paymentMode === "COD" && loading)}
                        className="w-full bg-indigo-600 text-white py-3 rounded-lg flex justify-center items-center gap-2 disabled:opacity-60"
                    >
                        {paymentMode === "ONLINE" && onlineLoading ? (
                            <>
                                <Loader className="animate-spin" /> Processing...
                            </>
                        ) : paymentMode === "COD" && loading ? (
                            <>
                                <Loader className="animate-spin" /> Placing Order...
                            </>
                        ) : paymentMode === "COD" ? (
                            "Place Order (Cash on Delivery)"
                        ) : (
                            <>
                                Pay Now <CreditCard size={18} />
                            </>
                        )}
                    </button>


                </div>
            </div>
        </div>
    );
}
