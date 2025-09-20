import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  Card,
  Tabs,
  Form,
  Input,
  Button,
  Upload,
  Avatar,
  message,
  Typography,
} from "antd";
import { UserOutlined, UploadOutlined, LockOutlined } from "@ant-design/icons";
import { selectCurrentUser } from "../features/authSlice";

const { Title } = Typography;
const { TabPane } = Tabs;

const Profile = () => {
  const user = useSelector(selectCurrentUser);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        name: user.name,
        email: user.email,
      });
    }
  }, [user, form]);

  const handleProfileUpdate = async (values) => {
    setLoading(true);
    try {
      // This will be replaced with API call
      console.log("Profile update:", values);
      message.success("Profile updated successfully!");
    } catch (error) {
      message.error("Failed to update profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async (values) => {
    setLoading(true);
    try {
      // This will be replaced with API call
      console.log("Password change:", values);
      message.success("Password changed successfully!");
      form.resetFields(["oldPassword", "newPassword", "confirmPassword"]);
    } catch (error) {
      message.error("Failed to change password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-md">
        <Title level={2} className="text-center mb-6">
          Profile Settings
        </Title>

        <div className="text-center mb-8">
          <Avatar size={100} icon={<UserOutlined />} />
          <Upload
            showUploadList={false}
            beforeUpload={() => false}
            className="mt-4 block"
          >
            <Button icon={<UploadOutlined />}>Change Avatar</Button>
          </Upload>
        </div>

        <Tabs defaultActiveKey="1">
          <TabPane tab="Profile Information" key="1">
            <Form form={form} layout="vertical" onFinish={handleProfileUpdate}>
              <Form.Item
                name="name"
                label="Full Name"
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
                <Input placeholder="Your email" disabled />
              </Form.Item>

              <Form.Item name="phone" label="Phone Number">
                <Input placeholder="Your phone number" />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  block
                >
                  Update Profile
                </Button>
              </Form.Item>
            </Form>
          </TabPane>

          <TabPane tab="Change Password" key="2">
            <Form layout="vertical" onFinish={handlePasswordChange}>
              <Form.Item
                name="oldPassword"
                label="Current Password"
                rules={[
                  {
                    required: true,
                    message: "Please enter your current password",
                  },
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined />}
                  placeholder="Current password"
                />
              </Form.Item>

              <Form.Item
                name="newPassword"
                label="New Password"
                rules={[
                  { required: true, message: "Please enter your new password" },
                  { min: 6, message: "Password must be at least 6 characters" },
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined />}
                  placeholder="New password"
                />
              </Form.Item>

              <Form.Item
                name="confirmPassword"
                label="Confirm New Password"
                dependencies={["newPassword"]}
                rules={[
                  {
                    required: true,
                    message: "Please confirm your new password",
                  },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("newPassword") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error("The two passwords do not match")
                      );
                    },
                  }),
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined />}
                  placeholder="Confirm new password"
                />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  block
                >
                  Change Password
                </Button>
              </Form.Item>
            </Form>
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default Profile;
