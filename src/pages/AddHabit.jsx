import { useNavigate } from "react-router-dom";

const AddHabit = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">
          Add New Habit
        </h2>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Habit Name"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
          />

          <select className="w-full px-4 py-2 border rounded-lg">
            <option>Daily</option>
            <option>Weekly</option>
          </select>

          <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
            Add Habit
          </button>
        </form>

        <button
          onClick={() => navigate("/dashboard")}
          className="mt-4 w-full text-indigo-600 font-semibold"
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default AddHabit;