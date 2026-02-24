function Summary({ subscriptions }) {
  const total = subscriptions.reduce(
    (sum, sub) => sum + sub.cost,
    0
  );

  return (
    <div className="summary">
      <h2>Total Monthly: ₹ {total}</h2>
      <h3>Total Yearly: ₹ {total * 12}</h3>
      <p>Total Subscriptions: {subscriptions.length}</p>
    </div>
  );
}

export default Summary;