import { useState, useEffect, useMemo } from "react";

function FeedCalculator() {
  const [firstDayFeed, setFirstDayFeed] = useState(
    () => localStorage.getItem("firstDayFeed") || ""
  );
  const [totalDays, setTotalDays] = useState(
    () => localStorage.getItem("totalDays") || ""
  );
  const [totalFeed, setTotalFeed] = useState(
    () => localStorage.getItem("totalFeed") || ""
  );
  const [inputType, setInputType] = useState(
    () => localStorage.getItem("inputType") || ""
  );

  // persist values
  useEffect(() => {
    localStorage.setItem("firstDayFeed", firstDayFeed);
    localStorage.setItem("totalDays", totalDays);
    localStorage.setItem("totalFeed", totalFeed);
    localStorage.setItem("inputType", inputType);
  }, [firstDayFeed, totalDays, totalFeed, inputType]);

  function calculateTotalValue() {
    const feed = parseFloat(firstDayFeed);
    const days = parseInt(totalDays);

    if (!feed || !days) {
      setTotalFeed("");
      return;
    }

    // simple progression formula
    const totalFeeds = (days / 2) * (2 * feed + (days - 1) * feed);
    setTotalFeed(totalFeeds.toFixed(2));
  }

  const totalBags =
    inputType === "Kg" && totalFeed
      ? (totalFeed / 50).toFixed(2)
      : "";

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
        🐓 Feed Calculator
      </h1>

      <div className="space-y-4">
        <input
          type="number"
          min="0"
          value={firstDayFeed}
          placeholder="First Day Feed (Kg)"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
          onChange={(e) => setFirstDayFeed(e.target.value)}
        />

        <input
          type="number"
          min="0"
          value={totalDays}
          placeholder="No. of Days"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
          onChange={(e) => setTotalDays(e.target.value)}
        />

        <select
          value={inputType}
          onChange={(e) => setInputType(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Choose Unit</option>
          <option value="Bag">Bags</option>
          <option value="Kg">Kg</option>
        </select>

        <button
          onClick={calculateTotalValue}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
        >
          Calculate
        </button>
      </div>

      {totalFeed && (
        <div className="mt-6 p-4 bg-gray-100 rounded-lg text-center">
          <p className="text-lg font-medium text-gray-700">
            Total Feed:{" "}
            <span className="font-bold text-blue-600">{totalFeed}</span>{" "}
            {inputType}
          </p>

          {inputType === "Kg" && (
            <p className="text-md text-gray-600 mt-2">
              Equivalent Bags:{" "}
              <span className="font-semibold text-indigo-600">
                {totalBags}
              </span>
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function Mortality() {
  const [totalChickens, setTotalChickens] = useState(() => {
    return Number(localStorage.getItem("totalChickens")) || 0;
  });
  const [remainingChickens, setRemainingChickens] = useState(() => {
    return Number(localStorage.getItem("remainingChickens")) || 0;
  });
  const [dailyMortality, setDailyMortality] = useState(0);
  const [mortalityRecords, setMortalityRecords] = useState(() => {
    return JSON.parse(localStorage.getItem("mortalityRecords")) || [];
  });
  const [time, setTime] = useState("");
  const [tempTotal, setTempTotal] = useState("");

  useEffect(() => {
    localStorage.setItem("totalChickens", totalChickens);
    localStorage.setItem("remainingChickens", remainingChickens);
  }, [totalChickens, remainingChickens]);

  useEffect(() => {
    localStorage.setItem("mortalityRecords", JSON.stringify(mortalityRecords));
  }, [mortalityRecords]);

  const handleSetTotalChickens = () => {
    const numberTotal = Number(tempTotal);
    if (numberTotal <= 0) return;
    setTotalChickens(numberTotal);
    setRemainingChickens(numberTotal);
    setTempTotal("");
  };

  const handleAddMortality = () => {
    if (dailyMortality <= 0 || dailyMortality > remainingChickens) return;
    const newRemaining = remainingChickens - dailyMortality;
    setRemainingChickens(newRemaining);
    const today = new Date().toLocaleDateString();
    setMortalityRecords([
      ...mortalityRecords,
      { date: today, mortality: Number(dailyMortality), time: time },
    ]);
    setDailyMortality(0);
    setTime("");
  };

  const handleReset = () => {
    if (!window.confirm("Are you sure you want to reset all data?")) return;
    localStorage.removeItem("totalChickens");
    localStorage.removeItem("remainingChickens");
    localStorage.removeItem("mortalityRecords");
    setTotalChickens(0);
    setRemainingChickens(0);
    setDailyMortality(0);
    setMortalityRecords([]);
    setTempTotal("");
    setTime("");
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {totalChickens === 0 ? (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-700">Enter Total Chickens:</h3>
          <input
            type="number"
            value={tempTotal}
            onChange={(e) => setTempTotal(e.target.value)}
            placeholder="Enter total chickens"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-400"
          />
          <button
            onClick={handleSetTotalChickens}
            className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
          >
            Save
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-white p-4 shadow rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800">
              Total Chickens: {totalChickens}
            </h3>
            <h3 className="text-lg font-semibold text-gray-800">
              Remaining Chickens: {remainingChickens}
            </h3>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-gray-700">Add Daily Mortality:</h4>
            <input
              type="number"
              value={dailyMortality}
              onChange={(e) => setDailyMortality(Number(e.target.value))}
              placeholder="Enter deaths today"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-400"
            />
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-400"
            >
              <option value="">Choose Time</option>
              <option value="Day">Day</option>
              <option value="Night">Night</option>
            </select>
            <button
              onClick={handleAddMortality}
              className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
            >
              Add
            </button>
          </div>

          <div>
            <h4 className="font-bold text-gray-700 mb-2">📊 Mortality Records:</h4>
            {mortalityRecords.length === 0 ? (
              <p className="text-gray-500">No records yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full table-auto border-collapse bg-white shadow rounded-lg">
                  <thead>
                    <tr className="bg-gray-200 text-gray-700">
                      <th className="px-4 py-2 border">Date</th>
                      <th className="px-4 py-2 border">Mortality</th>
                      <th className="px-4 py-2 border">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mortalityRecords.map((record, index) => (
                      <tr
                        key={index}
                        className={`text-center ${index % 2 === 0 ? "bg-gray-50" : "bg-white"}`}
                      >
                        <td className="px-4 py-2 border">{record.date}</td>
                        <td className="px-4 py-2 border text-red-600 font-bold">
                          {record.mortality}
                        </td>
                        <td className="px-4 py-2 border">{record.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <button
            onClick={handleReset}
            className="w-full bg-gray-800 text-white py-2 rounded-lg hover:bg-black transition"
          >
            Reset All Data
          </button>
        </div>
      )}
    </div>
  );
}


const STORAGE_KEY = "feedHistory";

function FeedHistory() {
  const [history, setHistory] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  const totals = useMemo(() => {
    let totalAdded = 0, totalRemoved = 0, remaining = 0;
    for (const e of history) {
      totalAdded += e.added;
      totalRemoved += e.removed;
      remaining += e.added - e.removed;
    }
    return { totalAdded, totalRemoved, remaining };
  }, [history]);

  const computedHistory = useMemo(() => {
    let running = 0;
    return history.map(e => {
      running += e.added - e.removed;
      return { ...e, remaining: running };
    });
  }, [history]);

  const [addBags, setAddBags] = useState("");
  const [removeBags, setRemoveBags] = useState("");

  const handleSubmit = () => {
    const added = Math.max(0, Number(addBags) || 0);
    const removed = Math.max(0, Number(removeBags) || 0);

    // 🚨 Prevent removing more than remaining
    if (removed > totals.remaining + added) {
      alert("❌ Cannot remove more bags than available!");
      return;
    }

    if (added === 0 && removed === 0) return;

    const entry = {
      id: crypto.randomUUID(),
      added,
      removed,
      date: new Date().toLocaleString(),
    };

    setHistory(prev => [...prev, entry]);
    setAddBags("");
    setRemoveBags("");
  };

  const handleReset = () => {
    if (!window.confirm("Are you sure you want to reset all feed history?")) return;
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="p-6 text-center w-full max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-green-600">📦 Feed Bag Tracker</h1>

      <div className="flex flex-wrap justify-center gap-3 mt-6">
        <input
          type="number"
          min="0"
          value={addBags}
          onChange={(e) => setAddBags(e.target.value)}
          placeholder="Add Bags (+)"
          className="border rounded p-2 w-36 text-center"
        />
        <input
          type="number"
          min="0"
          value={removeBags}
          onChange={(e) => setRemoveBags(e.target.value)}
          placeholder="Remove Bags (-)"
          className="border rounded p-2 w-36 text-center"
        />
        <button
          onClick={handleSubmit}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          ➕ Save
        </button>
        <button
          onClick={handleReset}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          🔄 Reset
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-lg">
        <div className="border rounded p-3">
          <p className="font-medium">Total Added</p>
          <p>{totals.totalAdded}</p>
        </div>
        <div className="border rounded p-3">
          <p className="font-medium">Total Removed</p>
          <p>{totals.totalRemoved}</p>
        </div>
        <div className="border rounded p-3">
          <p className="font-medium">Remaining</p>
          <p>{totals.remaining}</p>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Date</th>
              <th className="border px-4 py-2">+ Added</th>
              <th className="border px-4 py-2">- Removed</th>
              <th className="border px-4 py-2">Remaining</th>
            </tr>
          </thead>
          <tbody>
            {computedHistory.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-4 text-gray-500">
                  No feed bag history available.
                </td>
              </tr>
            ) : (
              computedHistory.map((entry) => (
                <tr key={entry.id} className="text-center">
                  <td className="border px-4 py-2">{entry.date}</td>
                  <td className="border px-4 py-2 text-green-600 font-bold">
                    +{entry.added}
                  </td>
                  <td className="border px-4 py-2 text-red-600 font-bold">
                    -{entry.removed}
                  </td>
                  <td className="border px-4 py-2">{entry.remaining}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}


function App() {
  const [activePage, setActivePage] = useState("feed");

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 to-gray-200">
      <div className="bg-white shadow-md p-4 flex justify-center gap-6 sticky top-0">
        <button
          onClick={() => setActivePage("feed")}
          className={`px-4 py-2 rounded-lg font-semibold transition ${activePage === "feed" ? "bg-blue-600 text-white" : "bg-gray-200 hover:bg-gray-300"
            }`}
        >
          Feed Calculator
        </button>
        <button
          onClick={() => setActivePage("mortality")}
          className={`px-4 py-2 rounded-lg font-semibold transition ${activePage === "mortality" ? "bg-red-600 text-white" : "bg-gray-200 hover:bg-gray-300"
            }`}
        >
          Mortality
        </button>
        <button
          onClick={() => setActivePage("history")}
          className={`px-4 py-2 rounded-lg font-semibold transition ${activePage === "history" ? "bg-green-600 text-white" : "bg-gray-200 hover:bg-gray-300"
            }`}
        >
          Feed History
        </button>
      </div>

      <div className="flex items-center justify-center p-6">
        {activePage === "feed" && <FeedCalculator />}
        {activePage === "mortality" && <Mortality />}
        {activePage === "history" && <FeedHistory />}
      </div>
    </div>
  );
}

export default App;
