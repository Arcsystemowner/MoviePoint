import { useState } from "react";
import { Form, Input, Rate, Button, Card, Typography, message } from "antd";
import { useSelector } from "react-redux";
import { selectCurrentUser } from "../features/authSlice";

const { Title, Paragraph } = Typography;
const { TextArea } = Input;

const Feedback = () => {
  const [form] = Form.useForm();
  const user = useSelector(selectCurrentUser);
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      // This will be replaced with an API call
      console.log("Feedback submitted:", values);
      message.success("Thank you for your feedback!");
      form.resetFields();
    } catch (error) {
      message.error("Failed to submit feedback. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-md">
        <Title level={2} className="text-center mb-6">
          Your Feedback Matters
        </Title>
        <Paragraph className="text-center mb-8">
          Help us improve your movie booking experience by sharing your
          thoughts.
        </Paragraph>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            name: user?.name || "",
            email: user?.email || "",
          }}
        >
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: "Please enter your name" }]}
          >
            <Input placeholder="Your name" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input placeholder="Your email" />
          </Form.Item>

          <Form.Item
            name="movieExperience"
            label="Rate your overall movie booking experience"
            rules={[{ required: true, message: "Please rate your experience" }]}
          >
            <Rate />
          </Form.Item>

          <Form.Item
            name="websiteExperience"
            label="Rate our website's ease of use"
            rules={[{ required: true, message: "Please rate the website" }]}
          >
            <Rate />
          </Form.Item>

          <Form.Item
            name="feedback"
            label="Detailed Feedback"
            rules={[
              { required: true, message: "Please provide your feedback" },
            ]}
          >
            <TextArea
              rows={4}
              placeholder="Tell us what you like and what we can improve..."
            />
          </Form.Item>

          <Form.Item name="suggestions" label="Suggestions for New Features">
            <TextArea
              rows={3}
              placeholder="Any features you'd like to see in the future?"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
            >
              Submit Feedback
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Feedback;
