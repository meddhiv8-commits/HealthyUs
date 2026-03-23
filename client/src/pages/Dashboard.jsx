import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import axios from "axios";

const Dashboard = () => {
  const { userInfo } = useSelector((state) => state.auth);

  const [nutrition, setNutrition] = useState(null);
  const [workouts, setWorkouts] = useState([]);

  const [calcMode, setCalcMode] = useState(false);
  const [goals, setGoals] = useState({
    gain: null,
    loss: null,
    maintain: null,
  });
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [gender, setGender] = useState("male");

  const [trackMode, setTrackMode] = useState(false);
  const [sport, setSport] = useState("Weightlifting");
  const [duration, setDuration] = useState("");

  useEffect(() => {
    if (userInfo) {
      fetchData();
    }
  }, [userInfo]);

  const fetchData = async () => {
    try {
      const nutRes = await axios.get("/api/nutrition", {
        withCredentials: true,
      });
      setNutrition(nutRes.data);
    } catch (e) {
      console.log("No nutrition plan.");
    }

    try {
      const wrkRes = await axios.get("/api/workouts", {
        withCredentials: true,
      });
      setWorkouts(wrkRes.data);
    } catch (e) {
      console.log("No workouts.");
    }
  };

  const handleCalcSubmit = async (e) => {
    e.preventDefault();

    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseInt(age);

    let bmr;
    if (gender === "male") {
      bmr = 10 * w + 6.25 * h - 5 * a + 5;
    } else {
      bmr = 10 * w + 6.25 * h - 5 * a - 161;
    }

    const tdee = bmr * 1.55;

    const macros = {
      gain: {
        calories: Math.round(tdee + 500),
        protein: Math.round(w * 2.2),
        fats: 0,
        carbs: 0,
      },
      loss: {
        calories: Math.round(tdee - 500),
        protein: Math.round(w * 2.2),
        fats: 0,
        carbs: 0,
      },
      maintain: {
        calories: Math.round(tdee),
        protein: Math.round(w * 2.2),
        fats: 0,
        carbs: 0,
      },
    };

    // Calculate carbs & fats for each goal using own calories
    ["gain", "loss", "maintain"].forEach((g) => {
      const cals = macros[g].calories;
      macros[g].fats = Math.round((cals * 0.25) / 9);
      macros[g].carbs = Math.round(
        (cals - macros[g].protein * 4 - macros[g].fats * 9) / 4,
      );
    });

    setGoals(macros);
    setCalcMode(false);
  };

  const handleTrackSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "/api/workouts",
        { sport, durationMinutes: Number(duration), exercises: [] },
        { withCredentials: true },
      );
      setWorkouts([res.data, ...workouts]);
      setTrackMode(false);
      setSport("Weightlifting");
      setDuration("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex-1 container mx-auto p-6 max-w-6xl overflow-y-auto">
      <header className="mb-10 mt-4">
        <h1 className="text-4xl font-display font-bold">Health Overview</h1>
        <p className="text-gray-400 mt-2">
          Welcome back, {userInfo?.name || "User"}! Ready to smash some goals?
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Nutrition Card */}
        <div className="glass-card p-6 rounded-2xl flex flex-col h-full border border-gray-800">
          <h3 className="text-xl font-bold mb-4 flex items-center text-primary-light">
            <svg
              className="w-6 h-6 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
              ></path>
            </svg>
            My Macros
          </h3>
          <div className="flex-1 flex flex-col py-2">
            {calcMode ? (
              <form
                onSubmit={handleCalcSubmit}
                className="flex flex-col gap-3 text-sm"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-300 mb-1">Age</label>
                    <input
                      type="number"
                      required
                      placeholder="25"
                      className="w-full bg-darkSurface p-2 rounded text-white border border-gray-600 focus:border-primary focus:outline-none"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-1">Gender</label>
                    <select
                      className="w-full bg-darkSurface p-2 rounded text-white border border-gray-600 focus:border-primary focus:outline-none"
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-1">
                      Weight (kg)
                    </label>
                    <input
                      type="number"
                      required
                      placeholder="75"
                      className="w-full bg-darkSurface p-2 rounded text-white border border-gray-600 focus:border-primary focus:outline-none"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-1">
                      Height (cm)
                    </label>
                    <input
                      type="number"
                      required
                      placeholder="180"
                      className="w-full bg-darkSurface p-2 rounded text-white border border-gray-600 focus:border-primary focus:outline-none"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                    />
                  </div>
                </div>
                <label className="text-gray-300 mt-1">
                  Calculate All Goals (Personal Stats)
                </label>
                <p className="text-xs text-gray-500 mb-2">
                  Uses YOUR age/weight/height - computes gain/loss/maintain
                  separately
                </p>
                <button
                  type="submit"
                  className="mt-3 w-full px-4 py-2 bg-primary text-white font-medium rounded hover:bg-primary-dark transition-colors"
                >
                  Calculate & Save
                </button>
                <button
                  type="button"
                  onClick={() => setCalcMode(false)}
                  className="mt-1 w-full text-gray-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
              </form>
            ) : goals.gain ? (
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-lg mb-2 text-primary-light border-b pb-1">
                    Muscle Gain
                  </h4>
                  <div className="grid grid-cols-2 gap-3 text-sm bg-darkSurface/50 p-4 rounded-xl border">
                    <div>
                      Calories:{" "}
                      <span className="font-bold">
                        {goals.gain.calories}kcal
                      </span>
                    </div>
                    <div>
                      Protein:{" "}
                      <span className="font-bold">{goals.gain.protein}g</span>
                    </div>
                    <div>
                      Carbs:{" "}
                      <span className="font-bold">{goals.gain.carbs}g</span>
                    </div>
                    <div>
                      Fat: <span className="font-bold">{goals.gain.fats}g</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2 text-orange-400 border-b pb-1">
                    Fat Loss
                  </h4>
                  <div className="grid grid-cols-2 gap-3 text-sm bg-darkSurface/50 p-4 rounded-xl border">
                    <div>
                      Calories:{" "}
                      <span className="font-bold">
                        {goals.loss.calories}kcal
                      </span>
                    </div>
                    <div>
                      Protein:{" "}
                      <span className="font-bold">{goals.loss.protein}g</span>
                    </div>
                    <div>
                      Carbs:{" "}
                      <span className="font-bold">{goals.loss.carbs}g</span>
                    </div>
                    <div>
                      Fat: <span className="font-bold">{goals.loss.fats}g</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2 text-emerald-400 border-b pb-1">
                    Maintenance
                  </h4>
                  <div className="grid grid-cols-2 gap-3 text-sm bg-darkSurface/50 p-4 rounded-xl border">
                    <div>
                      Calories:{" "}
                      <span className="font-bold">
                        {goals.maintain.calories}kcal
                      </span>
                    </div>
                    <div>
                      Protein:{" "}
                      <span className="font-bold">
                        {goals.maintain.protein}g
                      </span>
                    </div>
                    <div>
                      Carbs:{" "}
                      <span className="font-bold">{goals.maintain.carbs}g</span>
                    </div>
                    <div>
                      Fat:{" "}
                      <span className="font-bold">{goals.maintain.fats}g</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setCalcMode(true)}
                  className="mt-6 w-full px-4 py-2 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-all"
                >
                  Recalculate My Macros
                </button>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-center items-center text-center border border-dashed border-gray-600 rounded-xl bg-darkSurface/30 p-4">
                <span className="text-gray-400 text-sm">
                  No active nutrition plan mapped. Calculate your macros based
                  on your weight goals to start seeing them here.
                </span>
                <button
                  onClick={() => setCalcMode(true)}
                  className="mt-4 w-full px-4 py-2 bg-primary/20 text-primary font-medium rounded hover:bg-primary/30 transition-colors"
                >
                  Open Calculator
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Workout Tracker Card */}
        <div className="glass-card p-6 rounded-2xl flex flex-col h-full border border-gray-800">
          <h3 className="text-xl font-bold mb-4 flex items-center text-secondary-light">
            <svg
              className="w-6 h-6 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
            Recent Sessions
          </h3>
          <div className="flex-1 flex flex-col py-2">
            {trackMode ? (
              <form
                onSubmit={handleTrackSubmit}
                className="flex flex-col gap-3"
              >
                <label className="text-sm font-medium text-gray-300">
                  Sport Activity
                </label>
                <select
                  className="bg-darkSurface p-2 rounded text-white border border-gray-600 focus:border-secondary focus:outline-none"
                  value={sport}
                  onChange={(e) => setSport(e.target.value)}
                >
                  <option>Weightlifting</option>
                  <option>Cardio</option>
                  <option>Yoga</option>
                  <option>Functional Training</option>
                </select>
                <label className="text-sm font-medium text-gray-300 mt-2">
                  Duration (min)
                </label>
                <input
                  type="number"
                  required
                  placeholder="45"
                  className="w-full bg-darkSurface p-2 rounded text-white border border-gray-600 focus:border-secondary focus:outline-none"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                />

                <button
                  type="submit"
                  className="mt-3 w-full px-4 py-2 bg-secondary text-white font-medium rounded hover:bg-secondary-dark transition-colors"
                >
                  Log Session
                </button>
                <button
                  type="button"
                  onClick={() => setTrackMode(false)}
                  className="mt-1 w-full text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
              </form>
            ) : (
              <>
                {workouts.length > 0 ? (
                  <div className="space-y-3 flex-1 overflow-y-auto pr-2 max-h-48 mb-4">
                    {workouts.map((w, i) => (
                      <div
                        key={i}
                        className="flex justify-between items-center p-3 bg-darkSurface rounded-lg border border-gray-700/50"
                      >
                        <div>
                          <span className="font-medium text-sm block">
                            {w.sport}
                          </span>
                          <span className="text-xs text-gray-500">
                            {new Date(w.sessionDate).toLocaleDateString()}
                          </span>
                        </div>
                        <span className="text-sm font-bold text-secondary-light">
                          {w.durationMinutes} min
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col justify-center items-center py-6 text-center border border-dashed border-gray-600 rounded-xl bg-darkSurface/30 p-4">
                    <span className="text-gray-400 text-sm">
                      You haven't tracked any workouts yet. Time to hit the gym!
                    </span>
                  </div>
                )}
                <button
                  onClick={() => setTrackMode(true)}
                  className="mt-auto w-full px-4 py-2 bg-secondary/20 text-secondary font-medium rounded hover:bg-secondary/30 transition-colors"
                >
                  Start Tracker
                </button>
              </>
            )}
          </div>
        </div>

        {/* Exercise Library Card */}
        <div className="glass-card p-6 rounded-2xl flex flex-col h-full border border-gray-800">
          <h3 className="text-xl font-bold mb-4 flex items-center text-purple-400">
            <svg
              className="w-6 h-6 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              ></path>
            </svg>
            Exercise Library
          </h3>
          <ul className="space-y-3 flex-1 overflow-y-auto pr-2">
            <li className="flex justify-between items-center p-3 bg-darkSurface rounded-lg hover:bg-gray-800 transition cursor-pointer border border-transparent hover:border-purple-500/30">
              <div>
                <span
                  className="font-medium text-sm block cursor-help"
                  title="Barbell Bench Press: Lie on a flat bench, grab barbell. Lower to mid-chest. Press upward."
                >
                  Bench Press
                </span>
                <a
                  href="https://www.youtube.com/results?search_query=how+to+bench+press"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-purple-400 hover:underline"
                >
                  Watch Tutorial
                </a>
              </div>
              <span className="text-xs text-gray-500 bg-gray-900 px-2 py-1 rounded">
                Chest
              </span>
            </li>
            <li className="flex justify-between items-center p-3 bg-darkSurface rounded-lg hover:bg-gray-800 transition cursor-pointer border border-transparent hover:border-purple-500/30">
              <div>
                <span
                  className="font-medium text-sm block cursor-help"
                  title="Barbell Squat: Barbell on upper back, feet shoulder width. Bend knees and hips. Return to standing."
                >
                  Squats
                </span>
                <a
                  href="https://www.youtube.com/results?search_query=how+to+barbell+squat"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-purple-400 hover:underline"
                >
                  Watch Tutorial
                </a>
              </div>
              <span className="text-xs text-gray-500 bg-gray-900 px-2 py-1 rounded">
                Legs
              </span>
            </li>
            <li className="flex justify-between items-center p-3 bg-darkSurface rounded-lg hover:bg-gray-800 transition cursor-pointer border border-transparent hover:border-purple-500/30">
              <div>
                <span
                  className="font-medium text-sm block cursor-help"
                  title="Deadlift: Stand over loaded barbell, grab slightly past shoulder width. Hinge hips back, keep back straight. Push ground away."
                >
                  Deadlift
                </span>
                <a
                  href="https://www.youtube.com/results?search_query=how+to+deadlift"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-purple-400 hover:underline"
                >
                  Watch Tutorial
                </a>
              </div>
              <span className="text-xs text-gray-500 bg-gray-900 px-2 py-1 rounded">
                Back/Legs
              </span>
            </li>
            <li className="flex justify-between items-center p-3 bg-darkSurface rounded-lg hover:bg-gray-800 transition cursor-pointer border border-transparent hover:border-purple-500/30">
              <div>
                <span
                  className="font-medium text-sm block cursor-help"
                  title="Overhead Press: Stand, push barbell upwards from collarbones past chin to full lockout."
                >
                  Overhead Press
                </span>
                <a
                  href="https://www.youtube.com/results?search_query=how+to+overhead+press"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-purple-400 hover:underline"
                >
                  Watch Tutorial
                </a>
              </div>
              <span className="text-xs text-gray-500 bg-gray-900 px-2 py-1 rounded">
                Shoulders
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
