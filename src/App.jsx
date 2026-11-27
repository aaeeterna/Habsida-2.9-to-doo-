import "./App.css";
import NewTaskForm from "./components/NewTaskForm";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";
import { useState, useEffect } from "react";

const TODOS_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(TODOS_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setTasks(
          data.map(({ id, title, completed }) => ({
            id,
            title,
            completed,
            createdAt: new Date(),
            editing: false,
          })),
        );
      })
      .catch((err) => {
        if (err.name !== "AbortError") setError("Не удалось загрузить задачи");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const addTask = (title) => {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      createdAt: new Date(),
      completed: false,
      editing: false,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const startEditing = (id) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, editing: true } : task)),
    );
  };

  const cancelEditing = (id) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, editing: false } : task)),
    );
  };

  const updateTitle = (id, newTitle) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, title: newTitle, editing: false } : task,
      ),
    );
  };

  const activeCount = tasks.filter((task) => !task.completed).length;

  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <section className="todoapp">
      <header className="header">
        <h1>todos</h1>
        <NewTaskForm onAdd={addTask} />
      </header>

      <section className="main">
        {loading && <p style={{ padding: 16, margin: 0 }}>Loading...</p>}
        {error && <p style={{ padding: 16, margin: 0 }}>{error}</p>}

        {!loading && !error && (
          <TaskList
            tasks={visibleTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onStartEdit={startEditing}
            onCancelEdit={cancelEditing}
            onUpdateTitle={updateTitle}
          />
        )}

        <Footer
          activeCount={activeCount}
          filter={filter}
          onFilterChange={setFilter}
          onClearCompleted={clearCompleted}
        />
      </section>
    </section>
  );
}

export default App;
