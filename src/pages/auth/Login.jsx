import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  message,
  Checkbox,
  Divider,
  Space,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  GoogleOutlined,
  GithubOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { Eye, EyeOff } from "lucide-react";
import { setCredentials } from "../../features/authSlice";
import { useMutation } from "@tanstack/react-query";
import { login } from "../../services/authService";
import { useTheme } from "../../contexts/ThemeContext";

const { Title, Text } = Typography;

/**
 * Email validation regex
 */
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Login Component
 *
 * Features:
 * - Integration with React Router for navigation
 * - Redux for state management
 * - React Query for API calls
 * - Dark/Light mode with theme context
 * - Remember me functionality
 * - Social login options
 * - Smooth animations
 * - Responsive design
 * - Email validation
 */
const Login = () => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isDarkMode } = useTheme();

  const [rememberMe, setRememberMe] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const from = location.state?.from?.pathname || "/";

  // React Query mutation for login
  const { mutate, isPending } = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      dispatch(setCredentials(data));
      localStorage.setItem("token", data.token);
      message.success("Login successful!");
      navigate(from, { replace: true });
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Login failed. Please try again."
      );
    },
  });

  /**
   * Handle form submission
   */
  const onFinish = (values) => {
    if (!emailRegex.test(values.email)) {
      message.error("Please enter a valid email address!");
      return;
    }
    mutate(values);
  };

  /**
   * Handle social login
   */
  const handleSocialLogin = (provider) => {
    message.info(`${provider} login coming soon!`);
  };

  // Color tokens based on theme
  const bgGradient = isDarkMode
    ? "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
    : "bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50";

  const cardBg = isDarkMode ? "bg-slate-800/90" : "bg-white/90";
  const cardBorder = isDarkMode ? "border-slate-700" : "border-blue-100";
  const textColor = isDarkMode ? "text-white" : "text-gray-900";
  const secondaryText = isDarkMode ? "text-gray-400" : "text-gray-600";
  const inputBg = isDarkMode ? "bg-slate-700" : "bg-white";
  const inputBorder = isDarkMode ? "border-slate-600" : "border-gray-300";
  const inputBorderHover = isDarkMode
    ? "border-purple-500"
    : "border-purple-400";
  const dividerBg = isDarkMode ? "border-slate-600" : "border-gray-300";
  const buttonBgHover = isDarkMode
    ? "bg-slate-700 hover:bg-slate-600"
    : "bg-gray-100 hover:bg-gray-200";

  return (
    <div
      className={`min-h-screen flex items-center justify-center transition-colors duration-500 overflow-hidden px-4 py-8 ${bgGradient}`}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute top-20 -left-32 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob ${
            isDarkMode ? "bg-purple-900" : "bg-purple-300"
          }`}
        />
        <div
          className={`absolute -top-40 -right-32 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2s ${
            isDarkMode ? "bg-blue-900" : "bg-blue-300"
          }`}
        />
        <div
          className={`absolute -bottom-32 left-1/3 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4s ${
            isDarkMode ? "bg-pink-900" : "bg-pink-300"
          }`}
        />
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-md animate-fadeInScale">
        <Card
          className={`relative backdrop-blur-xl border-2 shadow-2xl transition-all duration-500 ${cardBg} ${cardBorder} ${
            isDarkMode ? "shadow-slate-900/50" : "shadow-purple-200/50"
          }`}
          bodyStyle={{
            padding: "2rem",
          }}
        >
          {/* Decorative Top Border */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

          {/* Header Section */}
          <div className="text-center mb-8 animate-fadeInDown">
            <div
              className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-4 bg-gradient-to-br ${
                isDarkMode
                  ? "from-blue-500/20 to-purple-500/20"
                  : "from-blue-100 to-purple-100"
              }`}
            >
              <UserOutlined
                className={`text-4xl ${
                  isDarkMode ? "text-blue-400" : "text-blue-600"
                }`}
              />
            </div>
            <Title
              level={2}
              className={`!mb-2 !mt-0 transition-colors duration-300 ${textColor}`}
            >
              Welcome Back
            </Title>
            <Text className={`transition-colors duration-300 ${secondaryText}`}>
              Login to CinemaHub and book your favorite movies
            </Text>
          </div>

          {/* Login Form */}
          <Form
            form={form}
            name="login"
            onFinish={onFinish}
            layout="vertical"
            requiredMark={false}
            className="space-y-4"
          >
            {/* Email Field */}
            <Form.Item
              name="email"
              rules={[
                { required: true, message: "Please input your email!" },
                {
                  validator: (_, value) => {
                    if (!value) return Promise.resolve();
                    if (emailRegex.test(value)) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error("Please enter a valid email address!")
                    );
                  },
                },
              ]}
              className="animate-fadeInUp"
              style={{ animationDelay: "0.1s" }}
            >
              <Input
                prefix={<UserOutlined className="text-purple-500" />}
                placeholder="Email Address"
                size="large"
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                type="email"
                className={`rounded-lg transition-all duration-300 border-2  ${
                  focusedField === "name"
                    ? isDarkMode
                      ? "border-purple-500 bg-slate-700 text-white shadow-lg shadow-purple-500/30"
                      : "border-purple-500 bg-white text-gray-900 shadow-lg shadow-purple-400/30"
                    : isDarkMode
                    ? "border-slate-600 bg-slate-700 text-white hover:border-purple-400"
                    : "border-purple-200 bg-white text-gray-900 hover:border-purple-300"
                }`}
              />
            </Form.Item>

            {/* Password Field */}

            <Form.Item
              name="password"
              rules={[
                { required: true, message: "Please input your password!" },
              ]}
              className="animate-fadeInUp transition-all duration-500"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="relative">
                <Input.Password
                  prefix={<LockOutlined className="text-pink-500" />}
                  placeholder="Password"
                  size="large"
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  className={`rounded-lg transition-all duration-300 border-2 ${
                    focusedField === "password"
                      ? isDarkMode
                        ? "border-pink-500 bg-slate-700 text-white shadow-lg shadow-pink-500/30"
                        : "border-pink-500 bg-white text-gray-900 shadow-lg shadow-pink-400/30"
                      : isDarkMode
                      ? "border-slate-600 bg-slate-700 text-white hover:border-pink-400"
                      : "border-purple-200 bg-white text-gray-900 hover:border-purple-300"
                  }`}
                />
              </div>
            </Form.Item>

            {/* Remember Me & Forgot Password */}
            <div
              className="flex items-center justify-between animate-fadeInUp"
              style={{ animationDelay: "0.2s" }}
            >
              <Checkbox
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className={isDarkMode ? "!text-gray-300" : "!text-gray-600"}
              >
                <span
                  className={isDarkMode ? "text-gray-300" : "text-gray-600"}
                >
                  Remember me
                </span>
              </Checkbox>
              <Link
                to="/forgot-password"
                className={`text-sm font-medium transition-colors ${
                  isDarkMode
                    ? "text-purple-400 hover:text-purple-300"
                    : "text-purple-600 hover:text-purple-700"
                }`}
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <Form.Item
              className="animate-fadeInUp !mt-8"
              style={{ animationDelay: "0.5s" }}
            >
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={isPending}
                className={`w-full rounded-lg text-base font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 border-0 ${
                  isDarkMode
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500"
                    : "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                }`}
                icon={!isPending && <ArrowRightOutlined />}
              >
                {isPending ? "Logging in..." : "Log In"}
              </Button>
            </Form.Item>
          </Form>

          {/* Divider */}
          <Divider
            className={`!my-6 animate-fadeInUp`}
            style={{ animationDelay: "0.3s" }}
          >
            <Text className={`text-xs ${secondaryText}`}>Or continue with</Text>
          </Divider>

          {/* Social Login Buttons */}
          <div
            className="grid grid-cols-2 gap-3 animate-fadeInUp"
            style={{ animationDelay: "0.35s" }}
          >
            <Button
              size="large"
              icon={<GoogleOutlined />}
              onClick={() => handleSocialLogin("Google")}
              className={`rounded-lg font-semibold transition-all ${buttonBgHover}`}
            >
              Google
            </Button>
            <Button
              size="large"
              icon={<GithubOutlined />}
              onClick={() => handleSocialLogin("GitHub")}
              className={`rounded-lg font-semibold transition-all ${buttonBgHover}`}
            >
              GitHub
            </Button>
          </div>

          {/* Sign Up Link */}
          <div
            className="text-center mt-6 animate-fadeInUp"
            style={{ animationDelay: "0.4s" }}
          >
            <Text className={secondaryText}>
              Don't have an account?{" "}
              <Link
                to="/register"
                className={`font-semibold transition-colors ${
                  isDarkMode
                    ? "text-purple-400 hover:text-purple-300"
                    : "text-purple-600 hover:text-purple-700"
                }`}
              >
                Sign up
              </Link>
            </Text>
          </div>
        </Card>

        {/* Footer Links */}
        <div
          className="text-center mt-6 animate-fadeInUp"
          style={{ animationDelay: "0.45s" }}
        >
          <Space className="flex justify-center" size="small">
            <Link
              to="/terms"
              className={`text-xs transition-colors ${
                isDarkMode
                  ? "text-gray-400 hover:text-gray-300"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Terms
            </Link>
            <Text className={`text-xs ${secondaryText}`}>•</Text>
            <Link
              to="/privacy"
              className={`text-xs transition-colors ${
                isDarkMode
                  ? "text-gray-400 hover:text-gray-300"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Privacy
            </Link>
            <Text className={`text-xs ${secondaryText}`}>•</Text>
            <Link
              to="/contact"
              className={`text-xs transition-colors ${
                isDarkMode
                  ? "text-gray-400 hover:text-gray-300"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Contact
            </Link>
          </Space>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2s {
          animation-delay: 2s;
        }

        .animation-delay-4s {
          animation-delay: 4s;
        }

        .animate-fadeInScale {
          animation: fadeInScale 0.8s ease-out;
        }

        .animate-fadeInDown {
          animation: fadeInDown 0.6s ease-out;
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default Login;
