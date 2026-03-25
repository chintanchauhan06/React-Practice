import React, { useState } from "react";

const Payment = () => {

  const [selectedMode, setSelectedMode] = useState(null);

  const payments = [
    { id: "UPI", info: "Instant transfer via UPI apps" },
    { id: "CARD", info: "Pay using credit or debit card" },
    { id: "COD", info: "Pay when the order arrives" },
  ];

  const selectedPayment = payments.find(
    (payment) => payment.id === selectedMode
  );

  return (
    <div>

      {payments.map((payment) => (
        <label key={payment.id} htmlFor={payment.id}>

          <input
            type="radio"
            name="payment"
            id={payment.id}
            value={payment.id}
            checked={selectedMode === payment.id}
            onChange={(e) => setSelectedMode(e.target.value)}
          />

          {payment.id}

        </label>
      ))}

      <p>Mode of payment: {selectedMode}</p>

      {selectedPayment && (
        <p>Details: {selectedPayment.info}</p>
      )}

    </div>
  );
};

export default Payment;