import { useState, useEffect } from "react";
import { Card, Table, Tabs, Typography, Tag, Button } from "antd";
import { useSelector } from "react-redux";
import { selectCurrentUser } from "../../features/authSlice";

const { Title } = Typography;
const { TabPane } = Tabs;

const UserDashboard = () => {
  const user = useSelector(selectCurrentUser);
  const [activeTab, setActiveTab] = useState("1");

  // Mock data - will be replaced with API calls
  const bookingHistory = [
    {
      id: 1,
      movieTitle: "Inception",
      date: "2025-09-25",
      time: "19:00",
      seats: ["A1", "A2"],
      status: "upcoming",
      theater: "Cinema Paradise",
    },
    {
      id: 2,
      movieTitle: "The Matrix",
      date: "2025-09-20",
      time: "18:30",
      seats: ["B5", "B6"],
      status: "completed",
      theater: "MoviePlex",
    },
  ];

  const votedMovies = [
    {
      id: 1,
      title: "Dune: Part Two",
      region: "North",
      votes: 156,
      status: "pending",
    },
    {
      id: 2,
      title: "Oppenheimer",
      region: "South",
      votes: 89,
      status: "approved",
    },
  ];

  const bookingColumns = [
    {
      title: "Movie",
      dataIndex: "movieTitle",
      key: "movieTitle",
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
      title: "Theater",
      dataIndex: "theater",
      key: "theater",
    },
    {
      title: "Seats",
      dataIndex: "seats",
      key: "seats",
      render: (seats) => seats.join(", "),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "upcoming" ? "blue" : "green"}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) =>
        record.status === "upcoming" ? (
          <Button type="link" danger>
            Cancel Booking
          </Button>
        ) : (
          <Button type="link">View Details</Button>
        ),
    },
  ];

  const votingColumns = [
    {
      title: "Movie",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Region",
      dataIndex: "region",
      key: "region",
    },
    {
      title: "Total Votes",
      dataIndex: "votes",
      key: "votes",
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
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <Title level={2} className="mb-6">
        Welcome back, {user?.name}!
      </Title>

      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <TabPane tab="Booking History" key="1">
          <Card>
            <Table
              columns={bookingColumns}
              dataSource={bookingHistory}
              rowKey="id"
              pagination={{ pageSize: 5 }}
            />
          </Card>
        </TabPane>

        <TabPane tab="Voted Movies" key="2">
          <Card>
            <Table
              columns={votingColumns}
              dataSource={votedMovies}
              rowKey="id"
              pagination={{ pageSize: 5 }}
            />
          </Card>
        </TabPane>
      </Tabs>
    </div>
  );
};

export default UserDashboard;
