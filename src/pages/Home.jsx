import { Typography, Card, Row, Col, Button } from "antd";
import { Link } from "react-router-dom";

const { Title, Paragraph } = Typography;

const Home = () => {
  // Mock data - will be replaced with real data from API
  const featuredMovies = [
    {
      id: 1,
      title: "Inception",
      image: "https://via.placeholder.com/300x400",
      rating: 4.5,
    },
    {
      id: 2,
      title: "The Matrix",
      image: "https://via.placeholder.com/300x400",
      rating: 4.8,
    },
    {
      id: 3,
      title: "Interstellar",
      image: "https://via.placeholder.com/300x400",
      rating: 4.7,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12 py-12 bg-gradient-to-r from-blue-900 to-purple-900 rounded-lg">
        <Title className="text-white mb-4">
          Welcome to Movie Ticket Booker
        </Title>
        <Paragraph className="text-gray-200 text-lg mb-6">
          Book your favorite movies, vote for new releases, and enjoy the best
          cinema experience
        </Paragraph>
        <Link to="/movies">
          <Button type="primary" size="large">
            Browse Movies
          </Button>
        </Link>
      </div>

      <Title level={2} className="mb-6">
        Featured Movies
      </Title>
      <Row gutter={[16, 16]} className="mb-12">
        {featuredMovies.map((movie) => (
          <Col key={movie.id} xs={24} sm={12} md={8}>
            <Card
              hoverable
              cover={<img alt={movie.title} src={movie.image} />}
              className="h-full"
            >
              <Card.Meta
                title={movie.title}
                description={`Rating: ${movie.rating}/5`}
              />
              <div className="mt-4">
                <Link to={`/movies/${movie.id}`}>
                  <Button type="primary" block>
                    Book Now
                  </Button>
                </Link>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]} className="mb-12">
        <Col xs={24} md={8}>
          <Card className="h-full text-center">
            <Title level={3}>Book Tickets</Title>
            <Paragraph>
              Easy and quick booking for all your favorite movies
            </Paragraph>
            <Link to="/movies">
              <Button type="primary">View Schedule</Button>
            </Link>
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card className="h-full text-center">
            <Title level={3}>Vote for Movies</Title>
            <Paragraph>
              Want a movie in your region? Vote and make it happen!
            </Paragraph>
            <Link to="/vote">
              <Button type="primary">Vote Now</Button>
            </Link>
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card className="h-full text-center">
            <Title level={3}>Theater Partners</Title>
            <Paragraph>
              Own a theater? Partner with us to reach more movie lovers
            </Paragraph>
            <Link to="/register">
              <Button type="primary">Join Us</Button>
            </Link>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Home;
