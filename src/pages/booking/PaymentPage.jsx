import { useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Steps, Button, Row, Col, Typography, message } from "antd";
import {
  SelectOutlined,
  CreditCardOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";

const { Title, Paragraph } = Typography;
const { Step } = Steps;

const PaymentPage = () => {
  const { bookingId } = useParams();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);

  // Mock data - will be replaced with API call
  const bookingDetails = {
    id: bookingId,
    movie: "Inception",
    theater: "Cinema Paradise",
    screen: "Screen 1",
    date: "2025-09-25",
    time: "19:00",
    seats: ["A1", "A2"],
    totalAmount: 24.0,
  };

  const handlePayment = async () => {
    setLoading(true);
    try {
      // This will be replaced with actual payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setCurrentStep(currentStep + 1);
      message.success("Payment processed successfully!");
    } catch (error) {
      message.error("Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    {
      title: "Review",
      icon: <SelectOutlined />,
      content: (
        <Card className="mb-4">
          <Title level={4}>Booking Details</Title>
          <Row gutter={[16, 16]}>
            <Col span={12}>
              <Paragraph>
                <strong>Movie:</strong> {bookingDetails.movie}
              </Paragraph>
              <Paragraph>
                <strong>Theater:</strong> {bookingDetails.theater}
              </Paragraph>
              <Paragraph>
                <strong>Screen:</strong> {bookingDetails.screen}
              </Paragraph>
            </Col>
            <Col span={12}>
              <Paragraph>
                <strong>Date:</strong> {bookingDetails.date}
              </Paragraph>
              <Paragraph>
                <strong>Time:</strong> {bookingDetails.time}
              </Paragraph>
              <Paragraph>
                <strong>Seats:</strong> {bookingDetails.seats.join(", ")}
              </Paragraph>
            </Col>
          </Row>
          <Paragraph className="text-right mt-4">
            <strong>Total Amount:</strong> ${bookingDetails.totalAmount}
          </Paragraph>
        </Card>
      ),
    },
    {
      title: "Payment",
      icon: <CreditCardOutlined />,
      content: (
        <Card className="mb-4">
          <Title level={4}>Payment Method</Title>
          <Paragraph>Select your payment method:</Paragraph>
          {/* Payment method selection will be added here */}
          <Button type="primary" onClick={handlePayment} loading={loading}>
            Process Payment
          </Button>
        </Card>
      ),
    },
    {
      title: "Confirmation",
      icon: <CheckCircleOutlined />,
      content: (
        <Card className="mb-4 text-center">
          <CheckCircleOutlined className="text-6xl text-green-500 mb-4" />
          <Title level={4}>Payment Successful!</Title>
          <Paragraph>
            Your booking has been confirmed. A confirmation email has been sent
            to your registered email address.
          </Paragraph>
          <Button type="primary">View Ticket</Button>
        </Card>
      ),
    },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="mb-8">
        <Steps current={currentStep}>
          {steps.map((item) => (
            <Step key={item.title} title={item.title} icon={item.icon} />
          ))}
        </Steps>
      </Card>

      {steps[currentStep].content}

      <div className="flex justify-between mt-8">
        {currentStep > 0 && (
          <Button onClick={() => setCurrentStep(currentStep - 1)}>
            Previous
          </Button>
        )}
        {currentStep < steps.length - 1 && (
          <Button
            type="primary"
            onClick={() => setCurrentStep(currentStep + 1)}
          >
            Next
          </Button>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;
