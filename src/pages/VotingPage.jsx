import { useState } from "react";
import { Card, Row, Col, Button, Typography, Progress, message } from "antd";
import { LikeOutlined, DislikeOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

const VotingPage = () => {
  const [votedMovies, setVotedMovies] = useState(new Set());

  // Mock data - will be replaced with API call
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Dune: Part Two",
      image: "https://via.placeholder.com/300x400",
      description:
        "The saga continues as Paul Atreides unites with Chani and the Fremen.",
      votes: 156,
      totalPossibleVotes: 500,
      region: "North",
    },
    {
      id: 2,
      title: "Oppenheimer",
      image: "https://via.placeholder.com/300x400",
      description:
        "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
      votes: 89,
      totalPossibleVotes: 500,
      region: "South",
    },
    {
      id: 3,
      title: "Mission: Impossible 7",
      image: "https://via.placeholder.com/300x400",
      description:
        "Ethan Hunt and his IMF team embark on their most dangerous mission yet.",
      votes: 234,
      totalPossibleVotes: 500,
      region: "West",
    },
  ]);

  const handleVote = (movieId) => {
    if (votedMovies.has(movieId)) {
      message.warning("You have already voted for this movie");
      return;
    }

    setMovies(
      movies.map((movie) =>
        movie.id === movieId ? { ...movie, votes: movie.votes + 1 } : movie
      )
    );
    setVotedMovies(new Set([...votedMovies, movieId]));
    message.success("Vote recorded successfully!");
  };

  return (
    <div className="max-w-6xl mx-auto">
      <Title level={2} className="mb-6">
        Vote for Movies
      </Title>
      <Paragraph className="mb-8">
        Help bring your favorite movies to your region! Movies with high votes
        are more likely to be screened in local theaters.
      </Paragraph>

      <Row gutter={[16, 16]}>
        {movies.map((movie) => (
          <Col key={movie.id} xs={24} md={8}>
            <Card
              hoverable
              cover={<img alt={movie.title} src={movie.image} />}
              className="h-full"
            >
              <Title level={4}>{movie.title}</Title>
              <Paragraph className="mb-4">{movie.description}</Paragraph>
              <Paragraph className="text-gray-600">
                Region: {movie.region}
              </Paragraph>

              <div className="mb-4">
                <Progress
                  percent={Math.round(
                    (movie.votes / movie.totalPossibleVotes) * 100
                  )}
                  format={() => `${movie.votes} votes`}
                />
              </div>

              <Button
                type="primary"
                icon={<LikeOutlined />}
                block
                onClick={() => handleVote(movie.id)}
                disabled={votedMovies.has(movie.id)}
              >
                {votedMovies.has(movie.id) ? "Voted" : "Vote Now"}
              </Button>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default VotingPage;
