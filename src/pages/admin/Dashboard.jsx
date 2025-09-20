import { useState } from "react";
import {
  Card,
  Table,
  Tabs,
  Typography,
  Tag,
  Button,
  Statistic,
  Row,
  Col,
  Modal,
  Select,
  message,
  Space,
  Badge,
} from "antd";
import {
  UserOutlined,
  BankOutlined,
  VideoCameraOutlined,
  DollarCircleOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";

const { Title } = Typography;
const { TabPane } = Tabs;
const { Option } = Select;
const { confirm } = Modal;

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("1");

  // Mock data - will be replaced with API calls
  const users = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      role: "user",
      status: "active",
      joinDate: "2025-08-15",
      bookings: 12,
    },
    {
      id: 2,
      name: "Cinema Paradise",
      email: "paradise@cinema.com",
      role: "theater",
      status: "pending",
      joinDate: "2025-09-20",
      revenue: 15000,
    },
    {
      id: 3,
      name: "MoviePlex",
      email: "info@movieplex.com",
      role: "theater",
      status: "active",
      joinDate: "2025-07-01",
      revenue: 25000,
    },
  ];

  const theaterRequests = [
    {
      id: 1,
      name: "Cinematic World",
      email: "info@cinematicworld.com",
      location: "Downtown",
      screens: 4,
      requestDate: "2025-09-21",
      status: "pending",
      documents: ["license.pdf", "certification.pdf"],
    },
    {
      id: 2,
      name: "Star Movies",
      email: "contact@starmovies.com",
      location: "Uptown",
      screens: 6,
      requestDate: "2025-09-20",
      status: "pending",
      documents: ["license.pdf", "certification.pdf"],
    },
  ];

  const reports = [
    {
      id: 1,
      type: "User Complaint",
      subject: "Booking Issue",
      reportedBy: "user@example.com",
      date: "2025-09-21",
      status: "pending",
      priority: "high",
    },
    {
      id: 2,
      type: "Theater Report",
      subject: "Technical Problem",
      reportedBy: "theater@example.com",
      date: "2025-09-20",
      status: "resolved",
      priority: "medium",
    },
  ];

  const handleStatusChange = (userId, newStatus) => {
    confirm({
      title: "Are you sure you want to change the user status?",
      icon: <ExclamationCircleOutlined />,
      content: "This action will affect the user's access to the system.",
      onOk() {
        // Will be replaced with API call
        message.success("User status updated successfully");
      },
    });
  };

  const handleTheaterApproval = (theaterId, action) => {
    confirm({
      title: `Are you sure you want to ${action} this theater?`,
      icon: <ExclamationCircleOutlined />,
      content: "This action cannot be undone.",
      onOk() {
        // Will be replaced with API call
        message.success(`Theater ${action}ed successfully`);
      },
    });
  };

  const userColumns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
      render: (role) => (
        <Tag color={role === "theater" ? "blue" : "green"}>
          {role.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag
          color={
            status === "active"
              ? "green"
              : status === "pending"
              ? "orange"
              : "red"
          }
        >
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: "Join Date",
      dataIndex: "joinDate",
      key: "joinDate",
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Select
            defaultValue={record.status}
            style={{ width: 120 }}
            onChange={(value) => handleStatusChange(record.id, value)}
          >
            <Option value="active">Active</Option>
            <Option value="suspended">Suspended</Option>
            <Option value="banned">Banned</Option>
          </Select>
          <Button type="link">View Details</Button>
        </Space>
      ),
    },
  ];

  const theaterRequestColumns = [
    {
      title: "Theater Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Location",
      dataIndex: "location",
      key: "location",
    },
    {
      title: "Screens",
      dataIndex: "screens",
      key: "screens",
    },
    {
      title: "Request Date",
      dataIndex: "requestDate",
      key: "requestDate",
    },
    {
      title: "Documents",
      dataIndex: "documents",
      key: "documents",
      render: (docs) => (
        <Space>
          {docs.map((doc, index) => (
            <Button key={index} type="link" size="small">
              {doc}
            </Button>
          ))}
        </Space>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            onClick={() => handleTheaterApproval(record.id, "approve")}
          >
            Approve
          </Button>
          <Button
            danger
            onClick={() => handleTheaterApproval(record.id, "reject")}
          >
            Reject
          </Button>
        </Space>
      ),
    },
  ];

  const reportColumns = [
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
    },
    {
      title: "Subject",
      dataIndex: "subject",
      key: "subject",
    },
    {
      title: "Reported By",
      dataIndex: "reportedBy",
      key: "reportedBy",
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Priority",
      dataIndex: "priority",
      key: "priority",
      render: (priority) => (
        <Tag
          color={
            priority === "high"
              ? "red"
              : priority === "medium"
              ? "orange"
              : "green"
          }
        >
          {priority.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "pending" ? "orange" : "green"}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: () => (
        <Button type="primary" size="small">
          Handle Report
        </Button>
      ),
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <Title level={2} className="mb-6">
        Admin Dashboard
      </Title>

      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Users"
              value={1250}
              prefix={<UserOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Active Theaters"
              value={15}
              prefix={<BankOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Movies"
              value={85}
              prefix={<VideoCameraOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Revenue"
              value={75000}
              prefix={<DollarCircleOutlined />}
              suffix="$"
            />
          </Card>
        </Col>
      </Row>

      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <TabPane
          tab={
            <span>
              Users & Theaters
              {users.some((u) => u.status === "pending") && (
                <Badge status="processing" className="ml-2" />
              )}
            </span>
          }
          key="1"
        >
          <Card>
            <Table
              columns={userColumns}
              dataSource={users}
              rowKey="id"
              pagination={{ pageSize: 10 }}
            />
          </Card>
        </TabPane>

        <TabPane
          tab={
            <span>
              Theater Requests
              <Badge count={theaterRequests.length} className="ml-2" />
            </span>
          }
          key="2"
        >
          <Card>
            <Table
              columns={theaterRequestColumns}
              dataSource={theaterRequests}
              rowKey="id"
              pagination={{ pageSize: 5 }}
            />
          </Card>
        </TabPane>

        <TabPane
          tab={
            <span>
              Reports & Issues
              {reports.some((r) => r.status === "pending") && (
                <Badge status="error" className="ml-2" />
              )}
            </span>
          }
          key="3"
        >
          <Card>
            <Table
              columns={reportColumns}
              dataSource={reports}
              rowKey="id"
              pagination={{ pageSize: 5 }}
            />
          </Card>
        </TabPane>
      </Tabs>
    </div>
  );
};

export default AdminDashboard;
