import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import {
  createPaymentStart,
  createPaymentSuccess,
  paymentFailure,
  resetPayment,
} from "../Redux/user/PaymentSlice";
import { useCart } from "../context/CartContext";

export default function PaymentPending() {
  const dispatch = useDispatch();
  const { clearCart } = useCart();
  const { state } = useLocation();
  const navigate = useNavigate();
  const orderId = state?.orderId;
  console.log(" Payment Pending page orderId : ", orderId);

  //   const handlePaymentStatus = async (e) => {
  //     try {
  //     } catch (err) {
  //       console.log(err.message);
  //     }
  //   };

  useEffect(() => {
    if (!orderId) return;

    const interval = setInterval(async () => {
      dispatch(createPaymentStart());
      try {
        const res = await fetch(`/api/payments/status/${orderId}`, {
          method: "GET",
        });
        const data = await res.json();
        const paymentStatus = data.paymentStatus;
        console.log(data);
        if (paymentStatus === "payment.captured") {
          clearCart();
          dispatch(createPaymentSuccess(data));
          clearInterval(interval);
          navigate("/order-success");
        } else {
          dispatch(paymentFailure(data));
          clearInterval(interval);
          navigate("/order-failure");
        }
      } catch (err) {
        dispatch(paymentFailure(err.message));
        console.log(err.message);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [orderId]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Processing your payment…</h2>
      <p>Please wait</p>
    </div>
  );
}
