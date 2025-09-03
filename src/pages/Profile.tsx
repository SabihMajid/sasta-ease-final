

import React, { useState, useEffect } from "react";

const placeholderAvatar = "/assets/hero-slide-1.jpg";


const LOCAL_KEY = "user_profile_info";

const Profile: React.FC = () => {
  const [editing, setEditing] = useState(false);
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    avatar: placeholderAvatar,
  });

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_KEY);
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setUser((prev) => ({ ...prev, avatar: ev.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = () => setEditing(true);
  const handleSave = () => {
    setEditing(false);
    localStorage.setItem(LOCAL_KEY, JSON.stringify(user));
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded-lg shadow">
      <div className="flex flex-col items-center">
        <img
          src={user.avatar || placeholderAvatar}
          alt="User Avatar"
          className="w-20 h-20 rounded-full mb-4 border-2 border-blue-200 object-cover"
        />
        {editing ? (
          <>
            <input
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="mb-2"
            />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={user.name}
              onChange={handleChange}
              className="w-full mb-2 px-3 py-2 border rounded"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={user.email}
              onChange={handleChange}
              className="w-full mb-2 px-3 py-2 border rounded"
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={user.phone}
              onChange={handleChange}
              className="w-full mb-2 px-3 py-2 border rounded"
            />
            <input
              type="text"
              name="address"
              placeholder="Address"
              value={user.address}
              onChange={handleChange}
              className="w-full mb-4 px-3 py-2 border rounded"
            />
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition w-full"
            >
              Save
            </button>
          </>
        ) : (
          <>
            <h2 className="text-xl font-semibold mb-1">{user.name || "Your Name"}</h2>
            <p className="text-gray-500 mb-2">{user.email || "your@email.com"}</p>
            <div className="w-full mt-4">
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Phone:</span>
                <span className="text-gray-800">{user.phone || "N/A"}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Address:</span>
                <span className="text-gray-800">{user.address || "N/A"}</span>
              </div>
            </div>
            <button
              onClick={handleEdit}
              className="mt-4 px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition w-full"
            >
              Edit
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Profile;
