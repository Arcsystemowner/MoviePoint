import { useState } from "react";
import { Card, Input, Table, Tag, Button, Typography, Space } from "antd";
import { SearchOutlined, StarOutlined } from "@ant-design/icons";

const { Title } = Typography;

const MovieList = () => {
  const [searchText, setSearchText] = useState("");

  // Mock data - will be replaced with API call
  const movies = [
    {
      id: 1,
      title: "Inception",
      genre: ["Action", "Sci-Fi"],
      rating: 4.5,
      status: "Now Showing",
      language: "English",
    },
    {
      id: 2,
      title: "The Matrix",
      genre: ["Action", "Sci-Fi"],
      rating: 4.8,
      status: "Now Showing",
      language: "English",
    },
    {
      id: 3,
      title: "Interstellar",
      genre: ["Sci-Fi", "Drama"],
      rating: 4.7,
      status: "Coming Soon",
      language: "English",
    },
  ];

  const columns = [
    {
      title: "Movie",
      dataIndex: "title",
      key: "title",
      sorter: (a, b) => a.title.localeCompare(b.title),
    },
    {
      title: "Genre",
      dataIndex: "genre",
      key: "genre",
      render: (genres) => (
        <>
          {genres.map((genre) => (
            <Tag color="blue" key={genre}>
              {genre}
            </Tag>
          ))}
        </>
      ),
      filters: [
        { text: "Action", value: "Action" },
        { text: "Sci-Fi", value: "Sci-Fi" },
        { text: "Drama", value: "Drama" },
      ],
      onFilter: (value, record) => record.genre.includes(value),
    },
    {
      title: "Rating",
      dataIndex: "rating",
      key: "rating",
      render: (rating) => (
        <Space>
          <StarOutlined style={{ color: "#fadb14" }} />
          {rating}/5
        </Space>
      ),
      sorter: (a, b) => a.rating - b.rating,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "Now Showing" ? "green" : "orange"}>
          {status}
        </Tag>
      ),
      filters: [
        { text: "Now Showing", value: "Now Showing" },
        { text: "Coming Soon", value: "Coming Soon" },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: "Language",
      dataIndex: "language",
      key: "language",
      filters: [
        { text: "English", value: "English" },
        { text: "Hindi", value: "Hindi" },
      ],
      onFilter: (value, record) => record.language === value,
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Button type="primary">
          {record.status === "Now Showing" ? "Book Now" : "Coming Soon"}
        </Button>
      ),
    },
  ];

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto">
      <Title level={2} className="mb-6">
        Movie Listings
      </Title>

      <Card className="mb-6">
        <Input
          placeholder="Search movies..."
          prefix={<SearchOutlined />}
          onChange={(e) => setSearchText(e.target.value)}
          className="mb-4"
          size="large"
        />

        <Table
          columns={columns}
          dataSource={filteredMovies}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} movies`,
          }}
        />
      </Card>
    </div>
  );
};

export default MovieList;
