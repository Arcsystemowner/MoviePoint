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
} from "antd";
import { useSelector } from "react-redux";
import {
  BarChartOutlined,
  CalendarOutlined,
  DollarCircleOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { selectCurrentUser } from "../../features/authSlice";

const { Title } = Typography;
const { TabPane } = Tabs;

const TheaterDashboard = () => {
  const user = useSelector(selectCurrentUser);
  const [activeTab, setActiveTab] = useState("1");

  // Mock data - will be replaced with API calls
  const screenings = [
    {
      id: 1,
      movie: "Inception",
      date: "2025-09-25",
      time: "19:00",
      hallNumber: "Hall 1",
      totalSeats: 100,
      bookedSeats: 45,
      revenue: 450,
    },
    {
      id: 2,
      movie: "The Matrix",
      date: "2025-09-25",
      time: "22:00",
      hallNumber: "Hall 2",
      totalSeats: 100,
      bookedSeats: 75,
      revenue: 750,
    },
  ];

  const movieRequests = [
    {
      id: 1,
      movie: "Dune: Part Two",
      votes: 156,
      requestDate: "2025-09-20",
      status: "pending",
    },
    {
      id: 2,
      movie: "Oppenheimer",
      votes: 89,
      requestDate: "2025-09-19",
      status: "approved",
    },
  ];

  const screeningColumns = [
    {
      title: "Movie",
      dataIndex: "movie",
      key: "movie",
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Time",
      dataIndex: "time",
      key: "time",
    },
    {
      title: "Hall",
      dataIndex: "hallNumber",
      key: "hallNumber",
    },
    {
      title: "Occupancy",
      key: "occupancy",
      render: (_, record) => (
        <Tag
          color={
            record.bookedSeats / record.totalSeats > 0.7 ? "green" : "blue"
          }
        >
          {record.bookedSeats}/{record.totalSeats}
        </Tag>
      ),
    },
    {
      title: "Revenue ($)",
      dataIndex: "revenue",
      key: "revenue",
    },
    {
      title: "Actions",
      key: "actions",
      render: () => <Button type="link">View Details</Button>,
    },
  ];

  const requestColumns = [
    {
      title: "Movie",
      dataIndex: "movie",
      key: "movie",
    },
    {
      title: "Votes",
      dataIndex: "votes",
      key: "votes",
    },
    {
      title: "Request Date",
      dataIndex: "requestDate",
      key: "requestDate",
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
      render: (_, record) =>
        record.status === "pending" ? (
          <Button type="primary" size="small">
            Approve Request
          </Button>
        ) : (
          <Button type="link">View Details</Button>
        ),
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <Title level={2} className="mb-6">
        Theater Dashboard - {user?.name}
      </Title>

      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic
              title="Today's Revenue"
              value={1200}
              prefix={<DollarCircleOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Bookings"
              value={120}
              prefix={<CalendarOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Average Occupancy"
              value={75}
              suffix="%"
              prefix={<TeamOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Movie Requests"
              value={5}
              prefix={<BarChartOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <TabPane tab="Current Screenings" key="1">
          <Card>
            <Table
              columns={screeningColumns}
              dataSource={screenings}
              rowKey="id"
              pagination={{ pageSize: 5 }}
            />
          </Card>
        </TabPane>

        <TabPane tab="Movie Requests" key="2">
          <Card>
            <Table
              columns={requestColumns}
              dataSource={movieRequests}
              rowKey="id"
              pagination={{ pageSize: 5 }}
            />
          </Card>
        </TabPane>
      </Tabs>
    </div>
  );
};

export default TheaterDashboard;
