import { Typography, Card, Row, Col, Button, Space, Carousel } from "antd";
import { Link } from "react-router-dom";
import { Star, Film, ThumbsUp, Users, Zap, Award } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";

const { Title, Paragraph, Text } = Typography;

/**
 * Home Component
 * Landing page showcasing featured movies, features, and call-to-actions
 * Fully integrated with theme context for dark/light mode support
 */
const Home = () => {
  const { isDarkMode } = useTheme();

  const featuredMovies = [
    {
      id: 1,
      title: "Inception",
      image: "https://via.placeholder.com/400x500?text=Inception",
      rating: 4.5,
      genre: "Sci-Fi/Thriller",
      description:
        "A thief who steals corporate secrets through dream-sharing technology",
    },
    {
      id: 2,
      title: "The Matrix",
      image: "https://via.placeholder.com/400x500?text=The+Matrix",
      rating: 4.8,
      genre: "Sci-Fi/Action",
      description:
        "A computer hacker learns from mysterious rebels about the true nature of his reality",
    },
    {
      id: 3,
      title: "Interstellar",
      image: "https://via.placeholder.com/400x500?text=Interstellar",
      rating: 4.7,
      genre: "Sci-Fi/Drama",
      description:
        "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival",
    },
    {
      id: 4,
      title: "The Dark Knight",
      image: "https://via.placeholder.com/400x500?text=The+Dark+Knight",
      rating: 4.9,
      genre: "Action/Crime",
      description:
        "When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest tests",
    },
  ];

  const features = [
    {
      icon: Film,
      title: "Book Tickets",
      description:
        "Easy and quick booking for all your favorite movies with instant confirmation",
      link: "/movies",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: ThumbsUp,
      title: "Vote for Movies",
      description:
        "Want a movie in your region? Vote and make it happen with our community voting system",
      link: "/vote",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Users,
      title: "Theater Partners",
      description:
        "Own a theater? Partner with us to reach more movie lovers and grow your business",
      link: "/register",
      color: "from-orange-500 to-red-500",
    },
  ];

  const stats = [
    { number: "10K+", label: "Movies Available", icon: Film },
    { number: "500+", label: "Theaters", icon: Users },
    { number: "100K+", label: "Happy Users", icon: Award },
    { number: "24/7", label: "Customer Support", icon: Zap },
  ];

  // Color tokens based on theme
  const textColor = isDarkMode ? "text-gray-100" : "text-gray-900";
  const secondaryText = isDarkMode ? "text-gray-400" : "text-gray-600";
  const bgSecondary = isDarkMode ? "bg-gray-800" : "bg-gray-50";
  const cardBg = isDarkMode ? "bg-gray-800" : "bg-white";
  const borderColor = isDarkMode ? "border-gray-700" : "border-gray-200";

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkMode ? "bg-gray-900" : "bg-gray-50"
      }`}
    >
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div
          className={`absolute inset-0 ${
            isDarkMode
              ? "bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900"
              : "bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"
          } opacity-90`}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32 text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md bg-white/10">
              <Film className="w-5 h-5 text-blue-300" />
              <Text className="!text-blue-200 font-medium">
                🎬 Book Your Next Movie Experience
              </Text>
            </div>

            <Title
              level={1}
              className="!text-white !text-4xl sm:!text-5xl lg:!text-6xl !font-bold drop-shadow-lg !m-0"
            >
              Welcome to CinemaHub
            </Title>

            <Paragraph className="!text-gray-100 !text-lg sm:!text-xl max-w-2xl mx-auto drop-shadow !m-0">
              Discover the magic of cinema. Book your favorite movies, vote for
              new releases, and enjoy the best cinema experience from anywhere.
            </Paragraph>

            <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/movies">
                <Button
                  type="primary"
                  size="large"
                  className="!h-12 !text-base !px-8 hover:scale-105 transition-transform shadow-lg"
                >
                  Browse Movies
                </Button>
              </Link>
              <Link to="/about">
                <Button
                  size="large"
                  className="!h-12 !text-base !px-8 !bg-white/20 !border-white !text-white hover:!bg-white/30 transition-colors"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Movies Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="mb-12">
          <Title level={2} className={`${textColor} !mb-2`}>
            🎬 Featured Movies
          </Title>
          <Paragraph className={secondaryText}>
            Check out our latest and most popular movies
          </Paragraph>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4" />
        </div>

        <Row gutter={[16, 24]} className="mb-16">
          {featuredMovies.map((movie) => (
            <Col key={movie.id} xs={24} sm={12} lg={6}>
              <div className="group h-full transition-all duration-300 hover:scale-105">
                <Card
                  hoverable
                  className={`!h-full !shadow-lg hover:!shadow-2xl transition-all border-0 overflow-hidden ${cardBg}`}
                  cover={
                    <div className="relative overflow-hidden bg-gray-400 h-80 sm:h-96">
                      <img
                        alt={movie.title}
                        src={movie.image}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-60 transition-opacity flex items-center justify-center">
                        <Link to={`/movies/${movie.id}`}>
                          <Button
                            type="primary"
                            size="large"
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            Book Now
                          </Button>
                        </Link>
                      </div>
                    </div>
                  }
                  bodyStyle={{ padding: "16px" }}
                >
                  <div className="space-y-3">
                    <div>
                      <Title
                        level={4}
                        className={`!m-0 !text-base ${textColor}`}
                      >
                        {movie.title}
                      </Title>
                      <Text className={secondaryText}>{movie.genre}</Text>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={
                              i < Math.floor(movie.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-400"
                            }
                          />
                        ))}
                      </div>
                      <Text className={`${secondaryText} text-sm`}>
                        {movie.rating}/5
                      </Text>
                    </div>

                    <Paragraph
                      className={`!m-0 text-sm ${secondaryText} line-clamp-2`}
                    >
                      {movie.description}
                    </Paragraph>

                    <Link to={`/movies/${movie.id}`}>
                      <Button
                        type="primary"
                        block
                        size="large"
                        className="!mt-4"
                      >
                        Book Now
                      </Button>
                    </Link>
                  </div>
                </Card>
              </div>
            </Col>
          ))}
        </Row>
      </div>

      {/* Stats Section */}
      <div
        className={`${bgSecondary} py-12 sm:py-16 transition-colors duration-300`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Row gutter={[16, 16]}>
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <Col key={idx} xs={12} sm={6} lg={6}>
                  <div
                    className={`text-center p-6 rounded-lg ${
                      isDarkMode ? "bg-gray-700" : "bg-white"
                    }`}
                  >
                    <Icon
                      className={`w-8 h-8 mx-auto mb-3 ${
                        isDarkMode ? "text-blue-400" : "text-blue-600"
                      }`}
                    />
                    <Title level={3} className={`!m-0 !text-2xl ${textColor}`}>
                      {stat.number}
                    </Title>
                    <Text className={secondaryText}>{stat.label}</Text>
                  </div>
                </Col>
              );
            })}
          </Row>
        </div>
      </div>

      {/* Features Section */}
      <div className={`py-16 sm:py-24 transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Title level={2} className={`${textColor} !mb-2`}>
              Why Choose CinemaHub?
            </Title>
            <Paragraph className={secondaryText}>
              Everything you need for the ultimate cinema experience
            </Paragraph>
          </div>

          <Row gutter={[24, 24]}>
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Col key={idx} xs={24} sm={12} lg={8}>
                  <div className="group h-full transition-all duration-300 hover:-translate-y-2">
                    <Card
                      className={`!h-full !shadow-md hover:!shadow-xl transition-all border-0 ${cardBg}`}
                      bodyStyle={{ padding: "32px 24px" }}
                    >
                      <div className="text-center space-y-4">
                        <div
                          className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.color} text-white transform group-hover:scale-110 transition-transform`}
                        >
                          <Icon size={32} />
                        </div>

                        <div>
                          <Title level={3} className={`!m-0 ${textColor}`}>
                            {feature.title}
                          </Title>
                          <Paragraph className={`!mt-3 ${secondaryText} !mb-0`}>
                            {feature.description}
                          </Paragraph>
                        </div>

                        <Link to={feature.link}>
                          <Button
                            type="primary"
                            ghost={isDarkMode}
                            className="!mt-4 w-full"
                          >
                            Learn More
                          </Button>
                        </Link>
                      </div>
                    </Card>
                  </div>
                </Col>
              );
            })}
          </Row>
        </div>
      </div>

      {/* CTA Section */}
      <div
        className={`${bgSecondary} py-16 sm:py-24 transition-colors duration-300`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`rounded-2xl p-8 sm:p-12 text-center ${
              isDarkMode
                ? "bg-gradient-to-r from-blue-900 to-purple-900"
                : "bg-gradient-to-r from-blue-600 to-purple-600"
            }`}
          >
            <Title level={2} className="!text-white !mb-4">
              Ready to Book Your Tickets?
            </Title>
            <Paragraph className="!text-gray-100 !text-lg mb-8 !m-0">
              Thousands of movies, theaters, and showtimes at your fingertips
            </Paragraph>
            <Space wrap justify="center">
              <Link to="/movies">
                <Button type="primary" size="large" className="!h-12 !px-8">
                  Get Started
                </Button>
              </Link>
              <Link to="/about">
                <Button
                  size="large"
                  className="!h-12 !px-8 !bg-white/20 !border-white !text-white hover:!bg-white/30"
                >
                  Learn More
                </Button>
              </Link>
            </Space>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer
        className={`${bgSecondary} border-t ${borderColor} py-8 transition-colors duration-300`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Row gutter={[24, 24]} className="mb-8">
            <Col xs={24} sm={12} lg={6}>
              <Title level={4} className={textColor}>
                CinemaHub
              </Title>
              <Paragraph className={secondaryText}>
                Your ultimate destination for booking movie tickets and
                discovering cinema magic.
              </Paragraph>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Title level={5} className={textColor}>
                Quick Links
              </Title>
              <div className="space-y-2">
                <Link
                  to="/"
                  className={`block ${secondaryText} hover:text-blue-500 transition-colors`}
                >
                  Home
                </Link>
                <Link
                  to="/movies"
                  className={`block ${secondaryText} hover:text-blue-500 transition-colors`}
                >
                  Movies
                </Link>
                <Link
                  to="/about"
                  className={`block ${secondaryText} hover:text-blue-500 transition-colors`}
                >
                  About
                </Link>
              </div>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Title level={5} className={textColor}>
                For Users
              </Title>
              <div className="space-y-2">
                <Link
                  to="/vote"
                  className={`block ${secondaryText} hover:text-blue-500 transition-colors`}
                >
                  Vote for Movies
                </Link>
                <Link
                  to="/request-movie"
                  className={`block ${secondaryText} hover:text-blue-500 transition-colors`}
                >
                  Request Movie
                </Link>
              </div>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Title level={5} className={textColor}>
                Support
              </Title>
              <div className="space-y-2">
                <Link
                  to="/feedback"
                  className={`block ${secondaryText} hover:text-blue-500 transition-colors`}
                >
                  Feedback
                </Link>
                <a
                  href="mailto:support@cinemahub.com"
                  className={`block ${secondaryText} hover:text-blue-500 transition-colors`}
                >
                  Contact Us
                </a>
              </div>
            </Col>
          </Row>
          <div className={`pt-8 border-t ${borderColor} text-center`}>
            <Text className={secondaryText}>
              © 2024 CinemaHub. All rights reserved. |
              <Button
                type="link"
                className={`!p-0 !ml-2 ${
                  isDarkMode ? "!text-blue-400" : "!text-blue-600"
                }`}
              >
                Privacy
              </Button>
              |
              <Button
                type="link"
                className={`!p-0 !mx-2 ${
                  isDarkMode ? "!text-blue-400" : "!text-blue-600"
                }`}
              >
                Terms
              </Button>
            </Text>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
