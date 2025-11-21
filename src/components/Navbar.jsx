/**
 * Navbar Component
 *
 * Purpose:
 * - Main navigation bar
 * - User authentication menu
 * - Theme toggle
 * - Navigation links based on role
 */

import React, { useState } from "react";
import { Layout, Menu, Dropdown, Avatar, Button, Space, Badge } from "antd";
import {
  HomeOutlined,
  FilmOutlined,
  LoginOutlined,
  UserOutlined,
  UserAddOutlined,
  LogoutOutlined,
  SettingOutlined,
  SunOutlined,
  MoonOutlined,
  DashboardOutlined,
  HeartOutlined,
} from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useTheme } from "../contexts/ThemeContext";
import { logout } from "../features/authSlice";
import {
  selectCurrentUser,
  selectCurrentRole,
  selectIsAuthenticated,
} from "../features/authSlice";

const { Header } = Layout;

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isDarkMode, toggleTheme } = useTheme();
  const [isTogglingTheme, setIsTogglingTheme] = useState(false);

  // Get auth state from Redux
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectCurrentUser);
  const role = useSelector(selectCurrentRole);

  /**
   * Handle Logout
   */
  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    navigate("/login");
  };

  /**
   * Handle Theme Toggle
   */
  const handleThemeToggle = () => {
    setIsTogglingTheme(true);
    toggleTheme();
    setTimeout(() => setIsTogglingTheme(false), 500);
  };

  /**
   * Menu Items for Authenticated Users
   */
  const profileMenuItems = [
    {
      key: "profile",
      icon: <UserOutlined />,
      label: <Link to="/profile">My Profile</Link>,
    },
    {
      key: "bookings",
      icon: <FilmOutlined />,
      label: <Link to="/user/dashboard">My Bookings</Link>,
    },
    {
      key: "settings",
      icon: <SettingOutlined />,
      label: "Settings",
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Logout",
      danger: true,
      onClick: handleLogout,
    },
  ];

  /**
   * Dashboard menu based on role
   */
  const getDashboardLink = () => {
    switch (role) {
      case "admin":
        return "/admin/dashboard";
      case "theater":
        return "/theater/dashboard";
      default:
        return "/user/dashboard";
    }
  };

  return (
    <Header
      className={`sticky top-0 z-50 ${
        isDarkMode ? "bg-gray-800" : "bg-white"
      } shadow-md flex items-center justify-between px-4 md:px-6`}
    >
      {/* Logo/Brand */}
      <div className="flex items-center space-x-2">
        <FilmOutlined className="text-2xl text-blue-500" />
        <Link
          to="/"
          className="text-xl font-bold text-gray-900 dark:text-white"
        >
          MoviePoint
        </Link>
      </div>

      {/* Main Navigation */}
      <Menu
        mode="horizontal"
        className={`flex-1 ml-8 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}
        items={[
          {
            key: "home",
            icon: <HomeOutlined />,
            label: <Link to="/">Home</Link>,
          },
          {
            key: "movies",
            icon: <FilmOutlined />,
            label: <Link to="/movies">Movies</Link>,
          },
          {
            key: "voting",
            icon: <HeartOutlined />,
            label: <Link to="/voting">Voting</Link>,
          },
          {
            key: "about",
            label: <Link to="/about">About</Link>,
          },
        ]}
      />

      {/* Right Side Actions */}
      <Space size="large" className="ml-auto">
        {/* Theme Toggle */}
        <Button
          type="text"
          icon={isDarkMode ? <SunOutlined /> : <MoonOutlined />}
          onClick={handleThemeToggle}
          loading={isTogglingTheme}
        />

        {/* Auth Menu */}
        {isAuthenticated && user ? (
          <>
            {/* Dashboard Link */}
            <Link to={getDashboardLink()}>
              <Button type="primary" icon={<DashboardOutlined />}>
                Dashboard
              </Button>
            </Link>

            {/* User Dropdown */}
            <Dropdown menu={{ items: profileMenuItems }} trigger={["click"]}>
              <Avatar
                size="large"
                icon={<UserOutlined />}
                className="cursor-pointer bg-blue-500"
              >
                {user?.fullName?.charAt(0)}
              </Avatar>
            </Dropdown>
          </>
        ) : (
          <Space>
            <Link to="/login">
              <Button type="primary" icon={<LoginOutlined />}>
                Sign In
              </Button>
            </Link>
            <Link to="/register">
              <Button icon={<UserAddOutlined />}>Sign Up</Button>
            </Link>
          </Space>
        )}
      </Space>
    </Header>
  );
};

export default Navbar;
