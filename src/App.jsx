
import { useEffect, useState } from "react";
import { App as AntApp, Layout, message } from "antd";
import {
  CheckCircleFilled,
  CloudOutlined,
} from "@ant-design/icons";

import TodoForm from "./components/TodoForm";
import TodoTable from "./components/TodoTable";
import TodoStats from "./components/TodoStats";

import "./App.css";
const { Header, Content } = Layout;

function TodoDashboard() {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load todos from localStorage
  useEffect(() => {
    const savedTodos = localStorage.getItem("taskflow-todos");

    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Save todos to localStorage
  useEffect(() => {
    localStorage.setItem(
      "taskflow-todos",
      JSON.stringify(todos)
    );
  }, [todos]);

  // Add / Update
  const handleSubmit = (values) => {
    setLoading(true);

    setTimeout(() => {
      if (editingTodo) {
        setTodos((previousTodos) =>
          previousTodos.map((todo) =>
            todo.id === editingTodo.id
              ? {
                  ...todo,
                  ...values,
                }
              : todo
          )
        );

        message.success("Todo updated successfully!");
        setEditingTodo(null);
      } else {
        const newTodo = {
          id: Date.now(),
          title: values.title,
          description: values.description,
          status: values.status,
          createdAt: new Date().toISOString(),
        };

        setTodos((previousTodos) => [
          newTodo,
          ...previousTodos,
        ]);

        message.success("Todo added successfully!");
      }

      setLoading(false);
    }, 400);
  };

  // Edit
  const handleEdit = (todo) => {
    setEditingTodo(todo);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete
  const handleDelete = (id) => {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    );

    if (editingTodo?.id === id) {
      setEditingTodo(null);
    }

    message.success("Todo deleted successfully!");
  };

  // Cancel edit
  const handleCancel = () => {
    setEditingTodo(null);
  };

  return (
    <Layout className="app-layout">

      {/* Header */}

      <Header className="app-header">
        <div className="brand">

          <div className="brand-logo">
            <CheckCircleFilled />
          </div>

          <div>
            <h1>TaskFlow</h1>
            <span>Todo Management System</span>
          </div>

        </div>

        <div className="storage-status">
          <CloudOutlined />
          <span>Storage == Fire Base</span>
        </div>
      </Header>

      {/* Content */}

      <Content className="app-content">

        <div className="content-wrapper">

          {/* Hero */}

          <section className="hero">

            <span className="hero-label">
              TODO DASHBOARD
            </span>

            <h2>
              Manage your tasks
              <br />
              <span>efficiently.</span>
            </h2>

            <p>
              Create, organize, update and track
              your daily tasks from one place.
            </p>

          </section>

          {/* Statistics */}

          <TodoStats todos={todos} />

          {/* Main */}

          <div className="main-grid">

            {/* Form */}

            <TodoForm
              editingTodo={editingTodo}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              loading={loading}
            />

            {/* Table */}

            <div className="table-card">

              <div className="table-header">

                <div>
                  <h2>All Todos</h2>

                  <p>
                    {todos.length}{" "}
                    {todos.length === 1
                      ? "task"
                      : "tasks"}{" "}
                    available
                  </p>
                </div>

                <div className="database-badge">
                  <CloudOutlined />
                  Fire Base
                </div>

              </div>

              <TodoTable
                todos={todos}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />

            </div>

          </div>

        </div>

      </Content>

      <footer className="app-footer">
        TaskFlow © 2026 • React + Ant Design ©Umar
      </footer>

    </Layout>
  );
}

function App() {
  return (
    <AntApp>
      <TodoDashboard />
    </AntApp>
  );
}

export default App;