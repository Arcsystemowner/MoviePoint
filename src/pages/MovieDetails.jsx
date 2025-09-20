import { useParams, useNavigate } from "react-router-dom";
import { Card, Row, Col, Typography, Button, Rate, Tag, Divider } from "antd";
import { ClockCircleOutlined, EnvironmentOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data - will be replaced with API call
  const movie = {
    id,
    title: "Inception",
    rating: 4.5,
    duration: "2h 28min",
    genre: ["Action", "Sci-Fi", "Thriller"],
    description:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    image: "https://via.placeholder.com/500x750",
    director: "Christopher Nolan",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Ellen Page"],
    screenings: [
      { id: 1, time: "10:00 AM", theater: "Hall 1", price: 12 },
      { id: 2, time: "2:30 PM", theater: "Hall 2", price: 12 },
      { id: 3, time: "6:00 PM", theater: "IMAX", price: 15 },
    ],
  };

  const handleBooking = () => {
    navigate(`/book/${id}`);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <Row gutter={[32, 32]}>
        <Col xs={24} md={8}>
          <img
            src={movie.image}
            alt={movie.title}
            className="w-full rounded-lg shadow-lg"
          />
        </Col>
        <Col xs={24} md={16}>
          <Title level={2}>{movie.title}</Title>
          <div className="flex items-center gap-4 mb-4">
            <Rate disabled defaultValue={movie.rating} />
            <span>({movie.rating}/5)</span>
          </div>

          <div className="mb-4">
            {movie.genre.map((g) => (
              <Tag key={g} color="blue" className="mr-2">
                {g}
              </Tag>
            ))}
          </div>

          <Paragraph className="text-lg mb-4">{movie.description}</Paragraph>

          <div className="mb-4">
            <ClockCircleOutlined className="mr-2" />
            {movie.duration}
          </div>

          <Divider />

          <Title level={4}>Cast & Crew</Title>
          <Paragraph>
            <strong>Director:</strong> {movie.director}
          </Paragraph>
          <Paragraph>
            <strong>Cast:</strong> {movie.cast.join(", ")}
          </Paragraph>

          <Divider />

          <Title level={4}>Available Screenings</Title>
          <Row gutter={[16, 16]}>
            {movie.screenings.map((screening) => (
              <Col key={screening.id} xs={24} sm={8}>
                <Card className="text-center">
                  <p className="text-lg font-bold">{screening.time}</p>
                  <p className="text-gray-600">
                    <EnvironmentOutlined className="mr-1" />
                    {screening.theater}
                  </p>
                  <p className="mb-2">${screening.price}</p>
                  <Button type="primary" block onClick={handleBooking}>
                    Book Now
                  </Button>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
    </div>
  );
};

export default MovieDetails;
