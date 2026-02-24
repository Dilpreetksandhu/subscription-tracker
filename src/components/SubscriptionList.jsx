function SubscriptionList({ subscriptions, deleteSubscription, setEditing }) {
    return (
      <div className="grid">
        {subscriptions.map((sub) => (
          <div className="card" key={sub.id}>
            <h3>{sub.name}</h3>
            <p>₹ {sub.cost} / month</p>
            <p>Category: {sub.category}</p>
  
            <div className="card-buttons">
              {/* EDIT BUTTON */}
              <button
                className="toggle-btn"
                onClick={() => setEditing(sub)}
              >
                Edit
              </button>
  
              {/* DELETE BUTTON */}
              <button
                className="delete-btn"
                onClick={() => deleteSubscription(sub.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  }
  
  export default SubscriptionList;