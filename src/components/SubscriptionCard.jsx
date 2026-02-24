function SubscriptionCard({ sub, deleteSubscription, setEditing }) {
  const isExpired =
    new Date(sub.nextPayment) < new Date();

  const daysLeft = Math.ceil(
    (new Date(sub.nextPayment) - new Date()) /
      (1000 * 60 * 60 * 24)
  );

  return (
    <div className="card">
      <h3>{sub.name}</h3>
      <p>₹ {sub.cost}/month</p>
      <p>Category: {sub.category}</p>

      <p>
        Status:
        <span className={isExpired ? "expired" : "active"}>
          {isExpired ? " Expired" : " Active"}
        </span>
      </p>

      {!isExpired && <p>{daysLeft} days left</p>}

      <div className="card-buttons">
        <button onClick={() => setEditing(sub)}>
          Edit
        </button>
        <button onClick={() => deleteSubscription(sub.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default SubscriptionCard;

