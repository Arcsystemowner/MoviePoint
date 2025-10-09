import { useState } from "react";
import { Card, Input, Table, Tag, Button, Typography, Space, Row, Col, Segmented, Spin } from "antd";
import { SearchOutlined, StarOutlined, TableOutlined, AppstoreOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useMovies } from "../services/movieService";
import { useTheme } from "../contexts/ThemeContext";

const { Title, Text } = Typography;

const MovieList = () => {
  const [searchText, setSearchText] = useState("");
  const [view, setView] = useState("grid");
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  // const { data: movies = [], isLoading } = useMovies();
  
  // Using mock data until API is connected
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
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <Title level={2} className="mb-4 md:mb-0">
          Movie Listings
        </Title>
        <Space wrap>
          <Input
            placeholder="Search movies..."
            prefix={<SearchOutlined />}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full md:w-auto"
            size="large"
          />
          <Segmented
            options={[
              {
                value: 'grid',
                icon: <AppstoreOutlined />,
              },
              {
                value: 'table',
                icon: <TableOutlined />,
              },
            ]}
            value={view}
            onChange={setView}
          />
        </Space>
      </div>

      <Card className={isDarkMode ? 'bg-dark-surface' : ''}>
        {view === 'grid' ? (
          <Row gutter={[16, 16]}>
            {filteredMovies.map((movie) => (
              <Col xs={24} sm={12} md={8} lg={6} key={movie.id}>
                <Card
                  hoverable
                  className={`h-full ${isDarkMode ? 'bg-dark-card' : ''}`}
                  cover={
                    <div className="h-48 bg-gray-200 flex items-center justify-center">
                      <Text>Movie Poster</Text>
                    </div>
                  }
                >
                  <Card.Meta
                    title={movie.title}
                    description={
                      <Space direction="vertical">
                        <Space>
                          {movie.genre.map((g) => (
                            <Tag color="blue" key={g}>
                              {g}
                            </Tag>
                          ))}
                        </Space>
                        <Space>
                          <StarOutlined style={{ color: "#fadb14" }} />
                          <Text>{movie.rating}/5</Text>
                        </Space>
                        <Tag color={movie.status === "Now Showing" ? "green" : "orange"}>
                          {movie.status}
                        </Tag>
                        <Button
                          type="primary"
                          block
                          onClick={() => navigate(`/movie/${movie.id}`)}
                        >
                          {movie.status === "Now Showing" ? "Book Now" : "Coming Soon"}
                        </Button>
                      </Space>
                    }
                  />
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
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
        )}
      </Card>
    </div>
  );
};

export default MovieList;
