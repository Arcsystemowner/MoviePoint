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
    <div className="max-w-6xl mx-auto p-4">
      <Row gutter={[32, 32]}>
        <Col xs={24} md={8}>
          <Card className="sticky top-4">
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
                className="mb-2"
              >
                {movie.shows.map((show) => (
                  <Option key={show.id} value={show.id}>
                    {show.date} - {show.time} ({show.screen})
                  </Option>
                ))}
              </Select>
              {selectedShow && (
                <Tag color="blue" className="text-base">
                  Price per seat: $
                  {movie.shows.find((s) => s.id === selectedShow)?.price}
                </Tag>
              )}
            </div>

            {selectedSeats.length > 0 && (
              <div className="mb-4 bg-gray-50 p-4 rounded-lg">
                <Title level={4}>Booking Summary</Title>
                <div className="mb-3">
                  <div className="font-medium mb-2">Selected Seats:</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedSeats.map((seat) => (
                      <Tag
                        key={seat}
                        color="green"
                        className="text-base px-3 py-1"
                      >
                        {seat}
                      </Tag>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-3">
                  <div className="flex justify-between items-center mb-2">
                    <span>Price per seat:</span>
                    <span>
                      ${movie.shows.find((s) => s.id === selectedShow)?.price}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span>Number of seats:</span>
                    <span>{selectedSeats.length}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg font-bold border-t pt-2">
                    <span>Total Amount:</span>
                    <span className="text-green-600">
                      $
                      {selectedSeats.length *
                        (movie.shows.find((s) => s.id === selectedShow)
                          ?.price || 0)}
                    </span>
                  </div>
                </div>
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
              <div className="w-3/4 h-12 bg-gray-800 mx-auto mb-12 rounded-lg flex items-center justify-center text-white font-bold">
                SCREEN
              </div>

              <div className="grid gap-3 mb-6">
                {seats.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex items-center">
                    <div className="w-8 text-right mr-4 font-medium text-gray-600">
                      {String.fromCharCode(65 + rowIndex)}
                    </div>
                    <div className="flex justify-center gap-3">
                      {row.map((seat, seatIndex) => (
                        <button
                          key={seat.id}
                          disabled={seat.status === "booked" || !selectedShow}
                          onClick={() => handleSeatClick(seat.id)}
                          className={`
                            w-10 h-10 rounded-lg
                            ${getSeatColor(
                              seat.status,
                              selectedSeats.includes(seat.id)
                            )}
                            text-white text-sm font-bold
                            transition-all duration-200
                            transform hover:scale-105
                            flex items-center justify-center
                            ${
                              !selectedShow
                                ? "opacity-50 cursor-not-allowed"
                                : ""
                            }
                          `}
                          title={
                            !selectedShow
                              ? "Please select a show time first"
                              : seat.status === "booked"
                              ? "Already booked"
                              : "Available"
                          }
                        >
                          {seatIndex + 1}
                        </button>
                      ))}
                    </div>
                    <div className="w-8 text-left ml-4 font-medium text-gray-600">
                      {String.fromCharCode(65 + rowIndex)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center gap-8 flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-blue-500 rounded-lg"></div>
                  <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-green-500 rounded-lg"></div>
                  <span>Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gray-400 rounded-lg"></div>
                  <span>Booked</span>
                </div>
              </div>

              {!selectedShow && (
                <div className="mt-6 text-yellow-600 bg-yellow-50 p-4 rounded-lg">
                  Please select a show time to start selecting seats
                </div>
              )}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default BookingPage;
