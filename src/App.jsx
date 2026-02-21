import React, { useState } from "react";

const App = () => {
  const [input, setInput] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const FetchProfile = async () => {
    if (!input.trim()) return;

    try {
      setLoading(true);
      setError("");
      setData(null);

      const res = await fetch(
        `https://www.reddit.com/user/${input}/about.json`,
        {
          headers: {
            Accept: "application/json",
          },
        }
      );

      const result = await res.json();

      if (!res.ok || !result.data) {
        throw new Error("User not found");
      }

      setData(result.data);
    } catch (err) {
      setError("User not found or Reddit blocked the request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center px-4 py-16 border-none">
      <div className="w-full max-w-xl bg-slate-900 rounded-3xl shadow-2xl p-8 border-slate-700">
        {/* <h1 className="text-3xl font-bold text-white text-center mb-6">
          Reddit Profile Finder
        </h1> */}

        <div className="flex gap-4">
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            placeholder="Enter Reddit Username"
            className="flex-1 px-5 py-3 rounded-xl bg-slate-900 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
          />

          <button
            onClick={FetchProfile}
            className="px-6 py-3 bg-orange-500 hover:opacity-70 text-white font-semibold rounded-xl transition duration-300 active:scale-95"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>

        {error && (
          <p className="text-red-400 mt-4 text-center">{error}</p>
        )}
      </div>

      {data && (
        <div className="mt-10 w-full max-w-xl bg-slate-800 rounded-3xl shadow-2xl p-10 border border-slate-700 text-center">
          <img
            src={
              data.icon_img
                ? data.icon_img.split("?")[0]
                : "https://www.redditstatic.com/avatars/defaults/v2/avatar_default_1.png"
            }
            alt="Profile"
            className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-orange-500 shadow-lg"
          />

          <h2 className="text-2xl font-bold text-white">{data.name}</h2>
          <p className="text-slate-400 mt-1">u/{data.name}</p>

          <div className="mt-6 grid grid-cols-2 gap-6 bg-slate-900 p-6 rounded-2xl">

            <div>
              <p className="text-2xl font-bold text-white">
                {data.total_karma}
              </p>
              <p className="text-slate-400 text-sm">Total Karma</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">
                {new Date(data.created_utc * 1000).toLocaleDateString()}
              </p>
              <p className="text-slate-400 text-sm">Joined</p>
            </div>
          </div>

          {data.is_gold && (
            <p className="mt-6 text-yellow-400 font-semibold">
              ⭐ Reddit Gold Member
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default App;