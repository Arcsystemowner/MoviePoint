/**
 * Register Component
 *
 * Purpose:
 * - User registration form with role selection
 * - Integrates with backend API via React Query
 * - Form validation and error handling
 * - Success redirect to login page
 *
 * Features:
 * - Email, password, name validation
 * - Role selection (user, theater, admin)
 * - Loading states during API call
 * - Error messages display
 * - Success notification
 *
 * Integration Notes:
 * - Uses authService.register() for API call
 * - Expects backend response: { success: boolean, message: string, token?: string, user?: object }
 * - Redirects to /login on successful registration
 *
 * To modify:
 * - Add more form fields: add new Form.Item inside the form
 * - Change validation rules: modify rules prop in Form.Item
 * - Update role options: modify roleOptions array
 */

import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Select,
  Card,
  Typography,
  message,
  Space,
  Divider,
} from "antd";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { useTheme } from "../../contexts/ThemeContext";
import { register } from "../../services/authService";
import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  TeamOutlined,
} from "@ant-design/icons";

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

/**
 * Register Component
 * Handles user registration with role selection and API integration
 */
const Register = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  const [focusedField, setFocusedField] = useState(null);

  /**
   * React Query mutation for user registration
   *
   * Flow:
   * 1. mutate(formData) is called with form values
   * 2. API call is made via register() function
   * 3. On success: show message, clear form, redirect to login
   * 4. On error: show error message to user
   *
   * isPending: boolean indicating if request is in progress
   * mutate: function to trigger the mutation
   */
  const { mutate, isPending } = useMutation({
    mutationFn: register,
    onSuccess: (data) => {
      // Show success message
      message.success(
        data.message || "Registration successful! Redirecting to login..."
      );

      // Clear form
      form.resetFields();

      // Redirect to login after 1.5 seconds
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    },
    onError: (error) => {
      // Show error message from server or default message
      const errorMessage =
        error.response?.data?.message || error.message || "Registration failed";
      message.error(errorMessage);
      console.error("Registration error:", error);
    },
  });

  /**
   * onFinish Handler
   * Called when form validation passes
   *
   * @param {Object} values - Form values from Ant Design Form
   * @param {string} values.fullName - User's full name
   * @param {string} values.email - User's email address
   * @param {string} values.password - User's password
   * @param {string} values.confirmPassword - Password confirmation
   * @param {string} values.role - Selected user role (user, theater, admin)
   */
  const onFinish = async (values) => {
    // Prepare data for API call (don't send confirmPassword to backend)
    const registrationData = {
      fullName: values.fullName,
      email: values.email,
      password: values.password,
      role: values.role || "user", // Default role is 'user'
    };

    // Call the mutation (API request)
    mutate(registrationData);
  };

  /**
   * Role options for selection
   * Each option represents a different user role in the system
   *
   * Roles:
   * - user: Regular customer for booking tickets
   * - theater: Cinema hall owner/manager
   * - admin: Website administrator
   */
  const roleOptions = [
    {
      label: "Customer (Book Tickets)",
      value: "user",
      description: "Browse and book movie tickets",
    },
    {
      label: "Theater Owner",
      value: "theater",
      description: "Manage cinema hall and screenings",
    },
    {
      label: "Admin",
      value: "admin",
      description: "Manage system and users (requires approval)",
    },
  ];

  return (
    <div
      className={`min-h-screen flex items-center justify-center ${
        isDarkMode ? "bg-gray-900" : "bg-gray-50"
      } py-12 px-4`}
    >
      <Card
        className={`w-full max-w-md shadow-lg ${
          isDarkMode ? "bg-gray-800" : "bg-white"
        }`}
        bordered={false}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <Title
            level={2}
            className={isDarkMode ? "text-white" : "text-gray-900"}
          >
            Create Account
          </Title>
          <Paragraph className={isDarkMode ? "text-gray-300" : "text-gray-600"}>
            Join MoviePoint to book tickets and discover movies
          </Paragraph>
        </div>

        <Divider />

        {/* Registration Form */}
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
          requiredMark="optional"
        >
          {/* Full Name Field */}
          <Form.Item
            name="fullName"
            label={
              <span className={isDarkMode ? "text-gray-200" : ""}>
                Full Name
              </span>
            }
            rules={[
              { required: true, message: "Please enter your full name" },
              { min: 3, message: "Name must be at least 3 characters" },
            ]}
            onFocus={() => setFocusedField("fullName")}
            onBlur={() => setFocusedField(null)}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="John Doe"
              size="large"
              className={`${
                focusedField === "fullName" ? "ring-2 ring-blue-500" : ""
              }`}
            />
          </Form.Item>

          {/* Email Field */}
          <Form.Item
            name="email"
            label={
              <span className={isDarkMode ? "text-gray-200" : ""}>
                Email Address
              </span>
            }
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email address" },
            ]}
            onFocus={() => setFocusedField("email")}
            onBlur={() => setFocusedField(null)}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder="your.email@example.com"
              size="large"
              type="email"
              className={`${
                focusedField === "email" ? "ring-2 ring-blue-500" : ""
              }`}
            />
          </Form.Item>

          {/* Password Field */}
          <Form.Item
            name="password"
            label={
              <span className={isDarkMode ? "text-gray-200" : ""}>
                Password
              </span>
            }
            rules={[
              { required: true, message: "Please enter a password" },
              { min: 8, message: "Password must be at least 8 characters" },
              {
                pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                message:
                  "Password must contain uppercase, lowercase, and numbers",
              },
            ]}
            onFocus={() => setFocusedField("password")}
            onBlur={() => setFocusedField(null)}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Enter a strong password"
              size="large"
              className={`${
                focusedField === "password" ? "ring-2 ring-blue-500" : ""
              }`}
            />
          </Form.Item>

          {/* Confirm Password Field */}
          <Form.Item
            name="confirmPassword"
            label={
              <span className={isDarkMode ? "text-gray-200" : ""}>
                Confirm Password
              </span>
            }
            dependencies={["password"]}
            rules={[
              { required: true, message: "Please confirm your password" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("Passwords do not match"));
                },
              }),
            ]}
            onFocus={() => setFocusedField("confirmPassword")}
            onBlur={() => setFocusedField(null)}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Confirm your password"
              size="large"
              className={`${
                focusedField === "confirmPassword" ? "ring-2 ring-blue-500" : ""
              }`}
            />
          </Form.Item>

          {/* Role Selection Field */}
          <Form.Item
            name="role"
            label={
              <span className={isDarkMode ? "text-gray-200" : ""}>I am a</span>
            }
            rules={[{ required: true, message: "Please select your role" }]}
          >
            <Select
              placeholder="Select your role"
              size="large"
              optionLabelProp="label"
            >
              {roleOptions.map((option) => (
                <Option key={option.value} value={option.value}>
                  <Space direction="vertical" size={0}>
                    <span className="font-semibold">{option.label}</span>
                    <span className="text-xs text-gray-500">
                      {option.description}
                    </span>
                  </Space>
                </Option>
              ))}
            </Select>
          </Form.Item>

          {/* Submit Button */}
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={isPending}
              disabled={isPending}
              className="mt-4"
            >
              {isPending ? "Creating Account..." : "Create Account"}
            </Button>
          </Form.Item>
        </Form>

        <Divider />

        {/* Footer - Login Link */}
        <div className="text-center">
          <Text className={isDarkMode ? "text-gray-300" : "text-gray-600"}>
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-500 font-semibold hover:text-blue-600"
            >
              Sign In
            </Link>
          </Text>
        </div>

        {/* Forgot Password Link */}
        <div className="text-center mt-2">
          <Link
            to="/forgot-password"
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Need help? Contact Support
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default Register;
