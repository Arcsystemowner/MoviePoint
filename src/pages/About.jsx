import { Typography, Card, Row, Col } from "antd";
import {
  TeamOutlined,
  SafetyOutlined,
  GlobalOutlined,
} from "@ant-design/icons";

const { Title, Paragraph } = Typography;

const About = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <Title level={1} className="text-center mb-8">
        About Movie Ticket Booker
      </Title>

      <Card className="mb-8">
        <Paragraph className="text-lg">
          Movie Ticket Booker is your one-stop platform for all movie ticketing
          needs. We connect movie lovers with theaters and provide a seamless
          booking experience.
        </Paragraph>
      </Card>

      <Row gutter={[16, 16]} className="mb-8">
        <Col xs={24} md={8}>
          <Card className="h-full text-center">
            <TeamOutlined className="text-4xl text-blue-600 mb-4" />
            <Title level={4}>Community Driven</Title>
            <Paragraph>
              Vote for movies you want to see in your local theaters
            </Paragraph>
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card className="h-full text-center">
            <SafetyOutlined className="text-4xl text-blue-600 mb-4" />
            <Title level={4}>Secure Booking</Title>
            <Paragraph>
              Safe and secure ticket booking with instant confirmation
            </Paragraph>
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card className="h-full text-center">
            <GlobalOutlined className="text-4xl text-blue-600 mb-4" />
            <Title level={4}>Wide Coverage</Title>
            <Paragraph>Partner with theaters across multiple regions</Paragraph>
          </Card>
        </Col>
      </Row>

      <Card className="mb-8">
        <Title level={3}>Our Mission</Title>
        <Paragraph>
          To revolutionize movie ticketing by creating a platform that brings
          together movie enthusiasts and theater owners, making the movie-going
          experience more accessible and enjoyable for everyone.
        </Paragraph>
      </Card>

      <Card>
        <Title level={3}>Contact Us</Title>
        <Paragraph>
          Have questions or suggestions? Feel free to reach out to us at
          support@movieticketbooker.com
        </Paragraph>
      </Card>
    </div>
  );
};

export default About;
