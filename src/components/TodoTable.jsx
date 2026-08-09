import {
  Button,
  Popconfirm,
  Space,
  Table,
  Tag,
  Tooltip,
} from "antd";

import {
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

function TodoTable({
  todos,
  onEdit,
  onDelete,
}) {
  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      width: 200,

      render: (title) => (
        <strong className="todo-title">
          {title}
        </strong>
      ),
    },

    {
      title: "Description",
      dataIndex: "description",
      key: "description",

      render: (description) => (
        <Tooltip title={description}>
          <span className="description-cell">
            {description}
          </span>
        </Tooltip>
      ),
    },

    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 140,

      render: (status) => (
        <Tag
          color={
            status === "Completed"
              ? "success"
              : "warning"
          }
          className="status-tag"
        >
          {status}
        </Tag>
      ),
    },

    {
      title: "Actions",
      key: "actions",
      width: 130,
      align: "center",

      render: (_, record) => (
        <Space>

          <Tooltip title="Edit Todo">
            <Button
              type="text"
              className="edit-button"
              icon={<EditOutlined />}
              onClick={() => onEdit(record)}
            />
          </Tooltip>

          <Popconfirm
            title="Delete this todo?"
            description="This action cannot be undone."
            okText="Delete"
            cancelText="Cancel"
            okButtonProps={{
              danger: true,
            }}
            onConfirm={() =>
              onDelete(record.id)
            }
          >
            <Tooltip title="Delete Todo">
              <Button
                type="text"
                danger
                className="delete-button"
                icon={<DeleteOutlined />}
              />
            </Tooltip>
          </Popconfirm>

        </Space>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={todos}
      pagination={{
        pageSize: 7,
      }}
      scroll={{
        x: 650,
      }}
      locale={{
        emptyText:
          "No todos yet. Create your first task!",
      }}
    />
  );
}

export default TodoTable;