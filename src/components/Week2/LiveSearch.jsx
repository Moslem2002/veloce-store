import { useState, useEffect } from "react";

export default function LiveSearch() {
  // STATES
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [newUserState, setNewUserState] = useState("");

  // 1. GETTING USERS BY useEffect
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  // 2. ADDING A NEW USER (IMMUTABILITY WITH SPREAD OPERATOR)
  const handleAddUser = (e) => {
    e.preventDefault();
    if (!newUserState.trim()) return;

    const newUser = {
      id: Date.now(),
      name: newUserState.trim(),
    };

    setUsers((prev) => [newUser, ...prev]);
    setNewUserState("");
  };

  // 3. FILTERING USERS WITHOUT MUTATING MAIN STATE
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="bg-gray-100 max-w-md p-6 rounded-xl shadow-sm space-y-5">
      <h2 className="text-xl font-bold text-gray-800">User Directory</h2>

      {/* Add User Form */}
      <form onSubmit={handleAddUser} className="flex gap-2">
        <input
          type="text"
          value={newUserState}
          onChange={(e) => setNewUserState(e.target.value)}
          placeholder="Add new user name..."
          className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-600"
        />
        <button
          type="submit"
          className="bg-emerald-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer"
        >
          Add
        </button>
      </form>

      {/* Live Search Input */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search users..."
        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-600"
      />

      {/* Users List */}
      {filteredUsers.length > 0 ? (
        <ul className="divide-y divide-gray-200 bg-white rounded-lg border border-gray-200">
          {filteredUsers.map((user) => (
            <li key={user.id} className="px-4 py-2.5 text-gray-700">
              {user.name}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-500 py-4">No users found.</p>
      )}
    </div>
  );
}
