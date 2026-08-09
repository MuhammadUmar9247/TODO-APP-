import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
  PercentageOutlined,
} from "@ant-design/icons";

function TodoStats({ todos }) {
  const total = todos.length;

  const completed = todos.filter(
    (todo) =>
      todo.status === "Completed"
  ).length;

  const pending = todos.filter(
    (todo) =>
      todo.status === "Pending"
  ).length;

  const progress =
    total === 0
      ? 0
      : Math.round(
          (completed / total) * 100
        );

  return (
    <div className="stats-grid">

      <div className="stat-card">
        <div className="stat-icon blue">
          <FileTextOutlined />
        </div>

        <div>
          <span>Total Todos</span>
          <strong>{total}</strong>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon orange">
          <ClockCircleOutlined />
        </div>

        <div>
          <span>Pending</span>
          <strong>{pending}</strong>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon green">
          <CheckCircleOutlined />
        </div>

        <div>
          <span>Completed</span>
          <strong>{completed}</strong>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon purple">
          <PercentageOutlined />
        </div>

        <div>
          <span>Progress</span>
          <strong>{progress}%</strong>
        </div>
      </div>

    </div>
  );
}

export default TodoStats;