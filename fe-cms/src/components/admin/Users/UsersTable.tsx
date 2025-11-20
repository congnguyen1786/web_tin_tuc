"use client";

import React, { useState } from "react";
import {
    Table,
    Button,
    Modal,
    Form,
    Input,
    Select,
    Space,
    Popconfirm,
    notification,
    Avatar,
} from "antd";
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    UserOutlined,
} from "@ant-design/icons";

const { Option } = Select;

interface User {
    id: number;
    role_id: string;
    full_name: string;
    email: string;
    password: string;
    avatar_url?: string;
    created_at: string;
    updated_at: string;
}

export default function UsersTable() {
    const [users, setUsers] = useState<User[]>([
        {
            id: 1,
            role_id: "admin",
            full_name: "Nguyễn Văn A",
            email: "nguyenvana@example.com",
            password: "123456",
            avatar_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGDZeYhIR7KgGwuReCDYnYtm14U28gkTOZFA&s",
            created_at: "2025-10-25 09:12",
            updated_at: "2025-10-28 15:47",
        },
        {
            id: 2,
            role_id: "user",
            full_name: "Trần Thị B",
            email: "tranthib@example.com",
            password: "123456",
            avatar_url: "https://reviewcongnghe.net/wp-content/uploads/2024/04/hinh-nen-may-tinh-dep-thumb.jpg",
            created_at: "2025-10-20 14:32",
            updated_at: "2025-10-27 08:20",
        },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [form] = Form.useForm();

    // 🔹 Mở modal (Thêm / Sửa)
    const openModal = (user?: User) => {
        if (user) {
            setEditingUser(user);
            form.setFieldsValue(user);
        } else {
            setEditingUser(null);
            form.resetFields();
        }
        setIsModalOpen(true);
    };

    // 🔹 Lưu dữ liệu
    const handleSave = () => {
        form
            .validateFields()
            .then((values) => {
                if (editingUser) {
                    setUsers((prev) =>
                        prev.map((u) =>
                            u.id === editingUser.id
                                ? { ...u, ...values, updated_at: new Date().toLocaleString() }
                                : u
                        )
                    );
                    notification.success({
                        message: "Cập nhật thành công 🎉",
                        description: `Thông tin của "${values.full_name}" đã được cập nhật.`,
                    });
                } else {
                    const newUser = {
                        id: users.length + 1,
                        ...values,
                        created_at: new Date().toLocaleString(),
                        updated_at: new Date().toLocaleString(),
                    };
                    setUsers([...users, newUser]);
                    notification.success({
                        message: "Thêm người dùng mới 👤",
                        description: `Người dùng "${values.full_name}" đã được thêm thành công.`,
                    });
                }
                setIsModalOpen(false);
            })
            .catch(() =>
                notification.error({
                    message: "Lỗi nhập liệu",
                    description: "Vui lòng điền đầy đủ thông tin người dùng.",
                })
            );
    };

    // 🔹 Xóa user
    const handleDelete = (id: number) => {
        const deletedUser = users.find((u) => u.id === id);
        setUsers((prev) => prev.filter((u) => u.id !== id));
        notification.info({
            message: "Đã xóa người dùng 🗑️",
            description: `Người dùng "${deletedUser?.full_name}" đã bị xóa.`,
        });
    };

    // 🔹 Cấu hình bảng
    const columns = [
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
            width: 60,
        },
        {
            title: "Avatar",
            dataIndex: "avatar_url",
            key: "avatar_url",
            render: (url: string) => (
                <Avatar
                    src={url || ""}
                    size={40}
                />
            ),
        },
        {
            title: "Họ và tên",
            dataIndex: "full_name",
            key: "full_name",
            render: (text: string) => <strong>{text}</strong>,
            responsive: ["xs", "sm", "md", "lg"],
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
            responsive: ["sm", "md", "lg"],
        },
        {
            title: "Mật khẩu",
            dataIndex: "password",
            key: "password",
            responsive: ["md", "lg"],
        },
        {
            title: "Vai trò",
            dataIndex: "role_id",
            key: "role_id",
            render: (role: string) => (
                <span
                    className={`px-2 py-1 rounded-md text-xs md:text-sm font-medium ${role === "admin"
                            ? "bg-purple-100 text-purple-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                >
                    {role === "admin" ? "Quản trị viên" : "Người dùng"}
                </span>
            ),
        },
        {
            title: "Cập nhật lúc",
            dataIndex: "updated_at",
            key: "updated_at",
            responsive: ["md", "lg"],
        },
        {
            title: "Hành động",
            key: "actions",
            render: (_: any, record: User) => (
                <Space size="small">
                    <Button
                        size="small"
                        icon={<EditOutlined />}
                        onClick={() => openModal(record)}
                    />
                    <Popconfirm
                        title="Bạn có chắc muốn xóa người dùng này không?"
                        onConfirm={() => handleDelete(record.id)}
                        okText="Xóa"
                        cancelText="Hủy"
                    >
                        <Button danger size="small" icon={<DeleteOutlined />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div className="p-2 sm:p-4">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-3">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800 flex items-center gap-2">
                    <UserOutlined /> Quản lý người dùng
                </h2>
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={() => openModal()}
                    className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto"
                >
                    Thêm người dùng
                </Button>
            </div>

            {/* Bảng người dùng */}
            <div className="overflow-x-auto rounded-lg shadow-sm">
                <Table
                    dataSource={users}
                    columns={columns}
                    rowKey="id"
                    pagination={{ pageSize: 5 }}
                    bordered
                    size="small"
                />
            </div>

            {/* Modal thêm / sửa */}
            <Modal
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                footer={null}
                centered
                width={window.innerWidth < 640 ? "90%" : 600}
                style={{ maxWidth: "95%" }}
            >
                <div className="text-center mb-6">
                    <h2
                        className={`text-xl sm:text-2xl font-bold ${editingUser ? "text-blue-600" : "text-green-600"
                            }`}
                    >
                        {editingUser
                            ? "✏️ Sửa thông tin người dùng"
                            : "🧑‍💻 Thêm người dùng mới"}
                    </h2>
                    <div className="w-16 h-[3px] bg-gradient-to-r from-indigo-400 to-blue-500 mx-auto mt-2 rounded-full"></div>
                </div>

                <Form form={form} layout="vertical">
                    <Form.Item
                        label="Họ và tên"
                        name="full_name"
                        rules={[{ required: true, message: "Nhập họ và tên" }]}
                    >
                        <Input placeholder="Nhập họ và tên" />
                    </Form.Item>

                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            { required: true, message: "Nhập email" },
                            { type: "email", message: "Email không hợp lệ" },
                        ]}
                    >
                        <Input placeholder="Nhập email" />
                    </Form.Item>

                    <Form.Item
                        label="Mật khẩu"
                        name="password"
                        rules={[{ required: true, message: "Nhập mật khẩu" }]}
                    >
                        <Input.Password placeholder="Nhập mật khẩu" />
                    </Form.Item>

                    <Form.Item label="Vai trò" name="role_id" initialValue="user">
                        <Select>
                            <Option value="user">Người dùng</Option>
                            <Option value="admin">Quản trị viên</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item label="Ảnh đại diện" name="avatar_url" valuePropName="fileList" getValueFromEvent={(e) => e?.fileList}>
                        <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                    const reader = new FileReader();
                                    reader.onload = () => {
                                        form.setFieldsValue({ avatar_url: reader.result });
                                    };
                                    reader.readAsDataURL(file);
                                }
                            }}
                        />
                    </Form.Item>


                    <div className="flex flex-col sm:flex-row justify-center gap-3 mt-6">
                        <Button
                            onClick={() => setIsModalOpen(false)}
                            className="w-full sm:w-auto"
                        >
                            Hủy
                        </Button>
                        <Button
                            type="primary"
                            onClick={handleSave}
                            className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto"
                        >
                            {editingUser ? "Cập nhật" : "Thêm mới"}
                        </Button>
                    </div>
                </Form>
            </Modal>
        </div>
    );
}
