import { useState, useEffect } from "react";
import SubscriptionForm from "./components/SubscriptionForm";
import SubscriptionList from "./components/SubscriptionList"; 
import Summary from "./components/Summary";

function App() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");
  const [theme, setTheme] = useState("light");

  // Load saved data
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("subs"));
    if (saved) setSubscriptions(saved);

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) setTheme(savedTheme);
  }, []);

  useEffect(() => {
    localStorage.setItem("subs", JSON.stringify(subscriptions));
  }, [subscriptions]);

  useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
    localStorage.setItem("theme", theme);
    
  }, [theme]);


  const addSubscription = (sub) => {
    if (editing) {
      setSubscriptions(
        subscriptions.map((s) =>
          s.id === editing.id ? sub : s
        )
      );
      setEditing(null);
    } else {
      setSubscriptions([
        ...subscriptions,
        { ...sub, id: Date.now() },
      ]);
    }
  };

  const deleteSubscription = (id) => {
    setSubscriptions(
      subscriptions.filter((s) => s.id !== id)
    );
  };

  const filteredSubs = subscriptions
    .filter((s) =>
      filter === "All" ? true : s.category === filter
    )
    .filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sort === "cost"
        ? b.cost - a.cost
        : a.name.localeCompare(b.name)
    );

  return (
<>


    <div className="container">
      <h1>Subscription Tracker</h1>

      <button
        className="theme-btn"
        onClick={() =>
          setTheme(theme === "light" ? "dark" : "light")
        }
      >
        {theme === "light" ? "🌙 Dark" : "☀ Light"}
      </button>

      

      <SubscriptionForm
        addSubscription={addSubscription}
        editing={editing}
      />

      {/* FILTERS */}
      <div className="filters">
        <select onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>Entertainment</option>
          <option>Education</option>
          <option>Productivity</option>
          <option>Other</option>
        </select>

        <input
          placeholder="Search..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setSort(e.target.value)}>
          <option value="name">Sort by Name</option>
          <option value="cost">Sort by Cost</option>
        </select>
      </div>

      <Summary subscriptions={subscriptions} />

      <SubscriptionList
  subscriptions={filteredSubs}
  deleteSubscription={deleteSubscription}
  setEditing={setEditing}
/>
    </div>
    </>
  );
}

export default App;