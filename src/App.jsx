import { useEffect, useState } from "react";

const DEFAULT_TASKS = [
  { id: 1, label: "📚 読書" },
  { id: 2, label: "💼 法人保険勉強" },
  { id: 3, label: "🎤 医療保険ロープレ" },
];

function getLevel(xp) {
  if (xp >= 2000) return 10;
  if (xp >= 1600) return 9;
  if (xp >= 1300) return 8;
  if (xp >= 1000) return 7;
  if (xp >= 800) return 6;
  if (xp >= 600) return 5;
  if (xp >= 450) return 4;
  if (xp >= 300) return 3;
  if (xp >= 150) return 2;
  return 1;
}

export default function App() {
  const today = new Date().toISOString().slice(0, 10);

  const [tasks, setTasks] = useState(DEFAULT_TASKS);
  const [done, setDone] = useState({});
  const [xp, setXp] = useState(0);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    const savedDone = localStorage.getItem("done");
    const savedXP = localStorage.getItem("xp");
    const savedDate = localStorage.getItem("date");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }

    if (savedXP) {
      setXp(Number(savedXP));
    }

    if (savedDate === today && savedDone) {
      setDone(JSON.parse(savedDone));
    } else {
      localStorage.setItem("date", today);
      localStorage.setItem("done", "{}");
    }
  }, [today]);

  const saveTasks = (updated) => {
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  const toggleTask = (id) => {
    const alreadyDone = done[id];

    const updatedDone = {
      ...done,
      [id]: !alreadyDone,
    };

    setDone(updatedDone);
    localStorage.setItem("done", JSON.stringify(updatedDone));

    if (!alreadyDone) {
      const updatedXP = xp + 40;
      setXp(updatedXP);
      localStorage.setItem("xp", updatedXP);
    }
  };

  const addTask = () => {
    if (!newTask.trim()) return;

    const updated = [
      ...tasks,
      {
        id: Date.now(),
        label: newTask,
      },
    ];

    saveTasks(updated);
    setNewTask("");
  };

  const deleteTask = (id) => {
    const updated = tasks.filter((task) => task.id !== id);
    saveTasks(updated);
  };

  const completedCount = tasks.filter((task) => done[task.id]).length;

  const level = getLevel(xp);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f1117",
        color: "white",
        padding: "24px",
        fontFamily: "sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center" }}>⚔️ KEN QUEST</h1>

      <div
        style={{
          background: "#1b1f2a",
          padding: "20px",
          borderRadius: "16px",
          marginBottom: "20px",
        }}
      >
        <h2>🦊 Lv.{level}</h2>

        <p>⚡ XP : {xp}</p>

        <p>
          ✅ {completedCount} / {tasks.length}
        </p>
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="新しいタスク"
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <button
          onClick={addTask}
          style={{
            padding: "10px 16px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          ＋追加
        </button>
      </div>

      {tasks.map((task) => (
        <div
          key={task.id}
          style={{
            background: done[task.id] ? "#1f3b28" : "#1b1f2a",
            padding: "16px",
            borderRadius: "12px",
            marginBottom: "10px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              cursor: "pointer",
              flex: 1,
            }}
            onClick={() => toggleTask(task.id)}
          >
            {done[task.id] ? "✅ " : "⬜ "}
            {task.label}
          </span>

          <button
            onClick={() => deleteTask(task.id)}
            style={{
              background: "#ff4d4d",
              color: "white",
              border: "none",
              borderRadius: "6px",
              padding: "6px 10px",
              cursor: "pointer",
            }}
          >
            削除
          </button>
        </div>
      ))}
    </div>
  );
}
