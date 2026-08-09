import { useEffect } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  Select,
  Space,
} from "antd";

import {
  PlusOutlined,
  SaveOutlined,
  CloseOutlined,
} from "@ant-design/icons";

function TodoForm({
  editingTodo,
  onSubmit,
  onCancel,
  loading,
}) {
  const [form] = Form.useForm();

  useEffect(() => {
    if (editingTodo) {
      form.setFieldsValue({
        title: editingTodo.title,
        description: editingTodo.description,
        status: editingTodo.status,
      });
    } else {
      form.resetFields();

      form.setFieldsValue({
        status: "Pending",
      });
    }
  }, [editingTodo, form]);

  const handleFinish = (values) => {
    onSubmit(values);

    if (!editingTodo) {
      form.resetFields();
      form.setFieldsValue({
        status: "Pending",
      });
    }
  };

  return (
    <Card className="form-card" bordered={false}>

      <div className="form-header">

        <div>
          <h2>
            {editingTodo
              ? "Edit Todo"
              : "Create New Todo"}
          </h2>

          <p>
            {editingTodo
              ? "Update your task information."
              : "Add a new task to your list."}
          </p>
        </div>

        <div className="form-icon">
          {editingTodo ? (
            <SaveOutlined />
          ) : (
            <PlusOutlined />
          )}
        </div>

      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={{
          status: "Pending",
        }}
      >

        <Form.Item
          label="Task Title"
          name="title"
          rules={[
            {
              required: true,
              message: "Please enter a title",
            },
            {
              min: 3,
              message:
                "Title must be at least 3 characters",
            },
          ]}
        >
          <Input
            size="large"
            placeholder="e.g. Complete React assignment"
          />
        </Form.Item>

        <Form.Item
          label="Description"
          name="description"
          rules={[
            {
              required: true,
              message:
                "Please enter a description",
            },
          ]}
        >
          <Input.TextArea
            rows={4}
            maxLength={300}
            showCount
            placeholder="Describe your task..."
          />
        </Form.Item>

        <Form.Item
          label="Status"
          name="status"
        >
          <Select size="large">
            <Select.Option value="Pending">
              Pending
            </Select.Option>

            <Select.Option value="Completed">
              Completed
            </Select.Option>
          </Select>
        </Form.Item>

        <Form.Item>
          <Space>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={loading}
              icon={
                editingTodo
                  ? <SaveOutlined />
                  : <PlusOutlined />
              }
            >
              {editingTodo
                ? "Update Todo"
                : "Add Todo"}
            </Button>

            {editingTodo && (
              <Button
                size="large"
                icon={<CloseOutlined />}
                onClick={() => {
                  form.resetFields();
                  onCancel();
                }}
              >
                Cancel
              </Button>
            )}

          </Space>
        </Form.Item>

      </Form>
    </Card>
  );
}

export default TodoForm;