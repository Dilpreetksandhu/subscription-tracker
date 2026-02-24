import { useState, useEffect } from "react";

function SubscriptionForm({ addSubscription, editing }) {
  const [name, setName] = useState("");
  const [cost, setCost] = useState("");
  const [category, setCategory] = useState("Entertainment");
  const [nextPayment, setNextPayment] = useState("");

  useEffect(() => {
    if (editing) {
      setName(editing.name);
      setCost(editing.cost);
      setCategory(editing.category);
      setNextPayment(editing.nextPayment);
    }
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();

    addSubscription({
      id: editing?.id,
      name,
      cost: Number(cost),
      category,
      nextPayment,
    });

    setName("");
    setCost("");
    setNextPayment("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Subscription Name"
        required
      />
      <input
        type="number"
        value={cost}
        onChange={(e) => setCost(e.target.value)}
        placeholder="Monthly Cost"
        required
      />
      <input
        type="date"
        value={nextPayment}
        onChange={(e) => setNextPayment(e.target.value)}
        required
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Entertainment</option>
        <option>Education</option>
        <option>Productivity</option>
        <option>Other</option>
      </select>

      <button type="submit">
        {editing ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default SubscriptionForm;