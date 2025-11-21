/**
 * ForgotPassword Component
 *
 * Purpose:
 * - Allow users to reset their password via email
 * - Two-step process: Email verification -> Password reset
 *
 * Features:
 * - Email validation
 * - OTP/Token verification
 * - Password reset with confirmation
 * - Loading states during API calls
 * - Error handling and user feedback
 *
 * Integration Notes:
 * - Uses authService.requestPasswordReset() to send reset email
 * - Uses authService.verifyResetToken() to verify OTP/token
 * - Uses authService.resetPassword() to update password
 * - Backend should send reset link via email with token
 *
 * To modify:
 * - Change verification method: update step logic
 * - Add phone verification: add new step
 * - Update email template: coordinated with backend
 */

import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  message,
  Steps,
  Divider,
  Space,
} from "antd";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { useTheme } from "../../contexts/ThemeContext";
import {
  MailOutlined,
  LockOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";

const { Title, Text, Paragraph } = Typography;

/**
 * Steps in the forgot password flow:
 * 0. Email verification - User enters email
 * 1. Token verification - User enters OTP/token from email
 * 2. Password reset - User enters new password
 */
const STEP_EMAIL = 0;
const STEP_VERIFY_TOKEN = 1;
const STEP_RESET_PASSWORD = 2;

const ForgotPassword = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  const [currentStep, setCurrentStep] = useState(STEP_EMAIL);
  const [userEmail, setUserEmail] = useState("");

  /**
   * Mutation for requesting password reset
   * Sends email with reset link/token
   */
  const requestResetMutation = useMutation({
    mutationFn: async (email) => {
      // Call your backend API here
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) throw new Error("Failed to send reset email");
      return response.json();
    },
    onSuccess: (data) => {
      message.success(
        "Reset link sent to your email. Please check your inbox."
      );
      setUserEmail(userEmail);
      setCurrentStep(STEP_VERIFY_TOKEN);
      form.resetFields();
    },
    onError: (error) => {
      message.error(error.message || "Failed to send reset email");
    },
  });

  /**
   * Mutation for verifying reset token
   * Verifies OTP/token sent to user's email
   */
  const verifyTokenMutation = useMutation({
    mutationFn: async (token) => {
      const response = await fetch("/api/auth/verify-reset-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail, token }),
      });
      if (!response.ok) throw new Error("Invalid or expired token");
      return response.json();
    },
    onSuccess: (data) => {
      message.success("Token verified! You can now reset your password.");
      setCurrentStep(STEP_RESET_PASSWORD);
      form.resetFields();
    },
    onError: (error) => {
      message.error(error.message || "Invalid token");
    },
  });

  /**
   * Mutation for resetting password
   * Updates user's password in database
   */
  const resetPasswordMutation = useMutation({
    mutationFn: async (passwordData) => {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: userEmail,
          newPassword: passwordData.newPassword,
        }),
      });
      if (!response.ok) throw new Error("Failed to reset password");
      return response.json();
    },
    onSuccess: (data) => {
      message.success("Password reset successful! Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    },
    onError: (error) => {
      message.error(error.message || "Failed to reset password");
    },
  });

  /**
   * Handle Step 1: Email Submission
   * @param {Object} values - Form values containing email
   */
  const handleEmailSubmit = (values) => {
    requestResetMutation.mutate(values.email);
  };

  /**
   * Handle Step 2: Token Verification
   * @param {Object} values - Form values containing reset token/OTP
   */
  const handleTokenSubmit = (values) => {
    verifyTokenMutation.mutate(values.resetToken);
  };

  /**
   * Handle Step 3: Password Reset
   * @param {Object} values - Form values containing new password
   */
  const handlePasswordSubmit = (values) => {
    resetPasswordMutation.mutate({
      newPassword: values.newPassword,
    });
  };

  /**
   * Handle Back Button
   * Go to previous step or navigate to login
   */
  const handleBack = () => {
    if (currentStep === STEP_EMAIL) {
      navigate("/login");
    } else {
      setCurrentStep(currentStep - 1);
      form.resetFields();
    }
  };

  const isPending =
    requestResetMutation.isPending ||
    verifyTokenMutation.isPending ||
    resetPasswordMutation.isPending;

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
        <div className="text-center mb-6">
          <Title
            level={2}
            className={isDarkMode ? "text-white" : "text-gray-900"}
          >
            Reset Password
          </Title>
          <Paragraph className={isDarkMode ? "text-gray-300" : "text-gray-600"}>
            Follow the steps below to reset your password
          </Paragraph>
        </div>

        {/* Steps Indicator */}
        <Steps
          current={currentStep}
          items={[{ title: "Email" }, { title: "Verify" }, { title: "Reset" }]}
          className="mb-6"
        />

        <Divider />

        {/* Step 1: Email Verification */}
        {currentStep === STEP_EMAIL && (
          <Form
            form={form}
            layout="vertical"
            onFinish={handleEmailSubmit}
            autoComplete="off"
          >
            <Paragraph
              className={isDarkMode ? "text-gray-300" : "text-gray-600"}
            >
              Enter your email address and we'll send you a link to reset your
              password.
            </Paragraph>

            <Form.Item
              name="email"
              label={
                <span className={isDarkMode ? "text-gray-200" : ""}>
                  Email Address
                </span>
              }
              rules={[
                { required: true, message: "Please enter your email" },
                { type: "email", message: "Please enter a valid email" },
              ]}
            >
              <Input
                prefix={<MailOutlined />}
                placeholder="your.email@example.com"
                size="large"
                type="email"
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                loading={isPending}
                disabled={isPending}
              >
                Send Reset Link
              </Button>
            </Form.Item>

            <Button
              type="text"
              block
              icon={<ArrowLeftOutlined />}
              onClick={handleBack}
            >
              Back to Login
            </Button>
          </Form>
        )}

        {/* Step 2: Token Verification */}
        {currentStep === STEP_VERIFY_TOKEN && (
          <Form
            form={form}
            layout="vertical"
            onFinish={handleTokenSubmit}
            autoComplete="off"
          >
            <Paragraph
              className={isDarkMode ? "text-gray-300" : "text-gray-600"}
            >
              We've sent a reset code to <strong>{userEmail}</strong>
            </Paragraph>

            <Form.Item
              name="resetToken"
              label={
                <span className={isDarkMode ? "text-gray-200" : ""}>
                  Reset Code
                </span>
              }
              rules={[
                { required: true, message: "Please enter the reset code" },
              ]}
            >
              <Input
                placeholder="Enter the code from your email"
                size="large"
                maxLength={6}
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                loading={isPending}
                disabled={isPending}
              >
                Verify Code
              </Button>
            </Form.Item>

            <Button type="text" block onClick={handleBack}>
              Back
            </Button>
          </Form>
        )}

        {/* Step 3: Password Reset */}
        {currentStep === STEP_RESET_PASSWORD && (
          <Form
            form={form}
            layout="vertical"
            onFinish={handlePasswordSubmit}
            autoComplete="off"
          >
            <Paragraph
              className={isDarkMode ? "text-gray-300" : "text-gray-600"}
            >
              Enter your new password below.
            </Paragraph>

            <Form.Item
              name="newPassword"
              label={
                <span className={isDarkMode ? "text-gray-200" : ""}>
                  New Password
                </span>
              }
              rules={[
                { required: true, message: "Please enter a new password" },
                { min: 8, message: "Password must be at least 8 characters" },
                {
                  pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                  message:
                    "Password must contain uppercase, lowercase, and numbers",
                },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Enter new password"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              label={
                <span className={isDarkMode ? "text-gray-200" : ""}>
                  Confirm Password
                </span>
              }
              dependencies={["newPassword"]}
              rules={[
                { required: true, message: "Please confirm your password" },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("newPassword") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error("Passwords do not match"));
                  },
                }),
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Confirm password"
                size="large"
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                loading={isPending}
                disabled={isPending}
              >
                Reset Password
              </Button>
            </Form.Item>
          </Form>
        )}
      </Card>
    </div>
  );
};

export default ForgotPassword;
