import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  useEffect(() => {
    if (!currentUser) {
      navigate("/");
      return;
    }
    setTodos(currentUser.todos || []);
  }, []);

  const saveTodos = (newTodos) => {
    setTodos(newTodos);
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const updatedUsers = users.map((u) =>
      u.email === currentUser.email ? { ...u, todos: newTodos } : u
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem(
      "currentUser",
      JSON.stringify({ ...currentUser, todos: newTodos })
    );
  };

  const addTodo = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    saveTodos([...todos, { text: task, done: false }]);
    setTask("");
  };

  const toggleTodo = (index) => {
    const newTodos = [...todos];
    newTodos[index].done = !newTodos[index].done;
    saveTodos(newTodos);
  };

  const deleteTodo = (index) => {
    saveTodos(todos.filter((_, i) => i !== index));
  };

  const logout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f1f3f5", // nền sáng xám nhạt
        fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "20px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
          padding: "30px",
          maxWidth: "500px",
          width: "100%",
        }}
      >
        <h3
          style={{
            fontWeight: "700",
            textAlign: "center",
            marginBottom: "20px",
            color: "#343a40",
          }}
        >
          Your To Do
        </h3>

        {/* Input form */}
        <form
          onSubmit={addTodo}
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "25px",
            border: "2px solid #dee2e6",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          <input
            type="text"
            placeholder="Add new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              padding: "12px 15px",
              fontSize: "15px",
              background: "#fff",
              color: "#212529",
            }}
          />
          <button
            type="submit"
            style={{
              width: "50px",
              height: "50px",
              background: "#0d6efd",
              color: "#fff",
              border: "none",
              fontSize: "24px",
              fontWeight: "bold",
              transition: "0.3s",
            }}
          >
            +
          </button>
        </form>

        {/* Todo list */}
        <div style={{ maxHeight: "300px", overflowY: "auto" }}>
          {todos.length === 0 ? (
            <p className="text-center text-muted">No tasks yet</p>
          ) : (
            todos.map((t, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  border: "1.5px solid #dee2e6",
                  borderRadius: "12px",
                  padding: "12px 15px",
                  marginBottom: "12px",
                  background: t.done ? "#f8f9fa" : "#fff",
                }}
              >
                <div className="form-check d-flex align-items-center">
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() => toggleTodo(i)}
                    id={`task-${i}`}
                    style={{
                      transform: "scale(1.2)",
                      accentColor: "#0d6efd",
                    }}
                  />
                  <label
                    htmlFor={`task-${i}`}
                    style={{
                      marginLeft: "8px",
                      fontWeight: "500",
                      textDecoration: t.done ? "line-through" : "none",
                      color: t.done ? "#adb5bd" : "#212529",
                      cursor: "pointer",
                    }}
                  >
                    {t.text}
                  </label>
                </div>
                <button
                  onClick={() => deleteTodo(i)}
                  style={{
                    background: "transparent",
                    border: "none",
                    fontSize: "22px",
                    lineHeight: "1",
                    color: "#dc3545",
                    cursor: "pointer",
                  }}
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: "20px",
            fontSize: "14px",
            color: "#6c757d",
            textAlign: "center",
          }}
        >
          Remaining todos: <b>{todos.filter((t) => !t.done).length}</b>
        </div>
        <div
          style={{
            marginTop: "10px",
            fontSize: "14px",
            color: "#6c757d",
            fontStyle: "italic",
            textAlign: "center",
          }}
        >
          "Doing what you love is the cornerstone of having abundance in your
          life."
        </div>

        <button
          onClick={logout}
          className="btn btn-outline-danger w-100"
          style={{
            marginTop: "25px",
            padding: "12px",
            borderRadius: "10px",
            fontWeight: "600",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
