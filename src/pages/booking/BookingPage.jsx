import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, Button, Row, Col, Typography, Select, Tag, message } from "antd";

const { Title, Paragraph } = Typography;
const { Option } = Select;

const BookingPage = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedShow, setSelectedShow] = useState(null);
  const [loading, setLoading] = useState(false);

  // Mock data - will be replaced with API call
  const movie = {
    id: movieId,
    title: "Inception",
    image: "https://via.placeholder.com/300x400",
    shows: [
      {
        id: 1,
        time: "10:00 AM",
        date: "2025-09-25",
        screen: "Screen 1",
        price: 12,
      },
      {
        id: 2,
        time: "2:30 PM",
        date: "2025-09-25",
        screen: "Screen 2",
        price: 12,
      },
      { id: 3, time: "6:00 PM", date: "2025-09-25", screen: "IMAX", price: 15 },
    ],
  };

  // Mock seats data
  const seats = Array.from({ length: 8 }, (_, row) =>
    Array.from({ length: 10 }, (_, col) => ({
      id: `${String.fromCharCode(65 + row)}${col + 1}`,
      status: Math.random() > 0.3 ? "available" : "booked",
    }))
  );

  const handleSeatClick = (seatId) => {
    if (!selectedShow) {
      message.warning("Please select a show time first");
      return;
    }

    setSelectedSeats((prev) => {
      if (prev.includes(seatId)) {
        return prev.filter((id) => id !== seatId);
      }
      if (prev.length >= 6) {
        message.warning("You can select maximum 6 seats");
        return prev;
      }
      return [...prev, seatId];
    });
  };

  const handleShowSelect = (showId) => {
    setSelectedShow(showId);
    setSelectedSeats([]);
  };

  const handleBooking = async () => {
    if (!selectedShow || selectedSeats.length === 0) {
      message.warning("Please select show time and seats");
      return;
    }

    setLoading(true);
    try {
      // This will be replaced with API call
      const mockBookingId = Math.random().toString(36).substring(7);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      message.success("Booking initiated! Proceeding to payment...");
      navigate(`/payment/${mockBookingId}`);
    } catch (error) {
      message.error("Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getSeatColor = (status, isSelected) => {
    if (status === "booked") return "bg-gray-400 cursor-not-allowed";
    if (isSelected) return "bg-green-500 hover:bg-green-600";
    return "bg-blue-500 hover:bg-blue-600";
  };

  return (
    <div className="max-w-6xl mx-auto">
      <Row gutter={[32, 32]}>
        <Col xs={24} md={8}>
          <Card>
            <img
              src={movie.image}
              alt={movie.title}
              className="w-full rounded-lg mb-4"
            />
            <Title level={3}>{movie.title}</Title>

            <div className="mb-4">
              <Title level={4}>Select Show</Title>
              <Select
                style={{ width: "100%" }}
                placeholder="Select show time"
                onChange={handleShowSelect}
              >
                {movie.shows.map((show) => (
                  <Option key={show.id} value={show.id}>
                    {show.date} - {show.time} ({show.screen})
                  </Option>
                ))}
              </Select>
            </div>

            {selectedSeats.length > 0 && (
              <div className="mb-4">
                <Title level={4}>Selected Seats</Title>
                {selectedSeats.map((seat) => (
                  <Tag key={seat} color="blue" className="mb-1">
                    {seat}
                  </Tag>
                ))}
                <Paragraph className="mt-2">
                  Total: $
                  {selectedSeats.length *
                    (movie.shows.find((s) => s.id === selectedShow)?.price ||
                      0)}
                </Paragraph>
              </div>
            )}

            <Button
              type="primary"
              block
              size="large"
              onClick={handleBooking}
              disabled={!selectedShow || selectedSeats.length === 0}
              loading={loading}
            >
              Proceed to Payment
            </Button>
          </Card>
        </Col>

        <Col xs={24} md={16}>
          <Card>
            <Title level={3}>Select Seats</Title>
            <div className="mb-8 text-center">
              <div className="w-3/4 h-8 bg-gray-300 mx-auto mb-8">SCREEN</div>

              <div className="grid gap-2 mb-4">
                {seats.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex justify-center gap-2">
                    {row.map((seat) => (
                      <button
                        key={seat.id}
                        disabled={seat.status === "booked"}
                        onClick={() => handleSeatClick(seat.id)}
                        className={`
                          w-8 h-8 rounded
                          ${getSeatColor(
                            seat.status,
                            selectedSeats.includes(seat.id)
                          )}
                          text-white text-sm font-bold
                          transition-colors
                        `}
                      >
                        {seat.id}
                      </button>
                    ))}
                  </div>
                ))}
              </div>

              <div className="flex justify-center gap-8">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded"></div>
                  <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span>Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gray-400 rounded"></div>
                  <span>Booked</span>
                </div>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default BookingPage;
