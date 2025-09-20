import { useState } from "react";
import { Card, Input, Form, Button, Typography, Select, message } from "antd";
import { SearchOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;
const { TextArea } = Input;
const { Option } = Select;

const MovieRequest = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      // This will be replaced with API call
      console.log("Movie request:", values);
      message.success("Movie request submitted successfully!");
      form.resetFields();
    } catch (error) {
      message.error("Failed to submit request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-md">
        <Title level={2} className="text-center mb-6">
          Request a Movie
        </Title>
        <Paragraph className="text-center mb-8">
          Want to watch a specific movie in your region? Submit a request and
          we'll try to make it happen!
        </Paragraph>

        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="movieTitle"
            label="Movie Title"
            rules={[
              { required: true, message: "Please enter the movie title" },
            ]}
          >
            <Input
              prefix={<SearchOutlined />}
              placeholder="Enter movie title"
            />
          </Form.Item>

          <Form.Item
            name="region"
            label="Your Region"
            rules={[{ required: true, message: "Please select your region" }]}
          >
            <Select placeholder="Select your region">
              <Option value="north">North Region</Option>
              <Option value="south">South Region</Option>
              <Option value="east">East Region</Option>
              <Option value="west">West Region</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="preferredTheater"
            label="Preferred Theater"
            rules={[
              { required: true, message: "Please select preferred theater" },
            ]}
          >
            <Select placeholder="Select preferred theater">
              <Option value="1">Cinema Paradise</Option>
              <Option value="2">MoviePlex</Option>
              <Option value="3">Star Movies</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="reason"
            label="Why do you want this movie in your region?"
            rules={[{ required: true, message: "Please provide a reason" }]}
          >
            <TextArea
              rows={4}
              placeholder="Tell us why this movie would be great for your region..."
            />
          </Form.Item>

          <Form.Item
            name="expectedAttendance"
            label="Expected Attendance"
            rules={[
              { required: true, message: "Please select expected attendance" },
            ]}
          >
            <Select placeholder="Select expected attendance">
              <Option value="50-100">50-100 people</Option>
              <Option value="100-200">100-200 people</Option>
              <Option value="200-500">200-500 people</Option>
              <Option value="500+">500+ people</Option>
            </Select>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
            >
              Submit Request
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default MovieRequest;
