import { Menu, Button, Switch } from "antd";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  HomeOutlined,
  VideoCameraOutlined,
  LikeOutlined,
  UserOutlined,
  LoginOutlined,
  LogoutOutlined,
  DashboardOutlined,
  InfoCircleOutlined,
  BulbOutlined,
  BulbFilled,
} from "@ant-design/icons";
import { useTheme } from "../contexts/ThemeContext";
import {
  selectIsAuthenticated,
  selectCurrentRole,
  logout,
} from "../features/authSlice";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isDarkMode, toggleTheme } = useTheme();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const userRole = useSelector(selectCurrentRole);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  // Common menu items for all users
  const publicItems = [
    {
      key: "/",
      icon: <HomeOutlined />,
      label: <Link to="/">Home</Link>,
    },
    {
      key: "/movies",
      icon: <VideoCameraOutlined />,
      label: <Link to="/movies">Movies</Link>,
    },
    {
      key: "/about",
      icon: <InfoCircleOutlined />,
      label: <Link to="/about">About</Link>,
    },
  ];

  // Role-specific menu items
  const roleBasedItems = {
    user: [
      {
        key: "/vote",
        icon: <LikeOutlined />,
        label: <Link to="/vote">Vote for Movies</Link>,
      },
      {
        key: "/request-movie",
        icon: <VideoCameraOutlined />,
        label: <Link to="/request-movie">Request Movie</Link>,
      },
    ],
    theater: [
      {
        key: "/theater",
        icon: <DashboardOutlined />,
        label: <Link to="/theater">Theater Dashboard</Link>,
      },
    ],
    admin: [
      {
        key: "/admin",
        icon: <DashboardOutlined />,
        label: <Link to="/admin">Admin Dashboard</Link>,
      },
    ],
  };

  const authItems = isAuthenticated
    ? [
        ...(roleBasedItems[userRole] || []),
        {
          key: "/profile",
          icon: <UserOutlined />,
          label: <Link to="/profile">Profile</Link>,
        },
        {
          key: "logout",
          icon: <LogoutOutlined />,
          label: <span onClick={handleLogout}>Logout</span>,
        },
      ]
    : [
        {
          key: "/login",
          icon: <LoginOutlined />,
          label: <Link to="/login">Login</Link>,
        },
      ];
  const items = [...publicItems, ...authItems];

  return (
    <div className="flex items-center bg-[#001529] text-white">
      <Menu
        theme={isDarkMode ? "dark" : "light"}
        mode="horizontal"
        selectedKeys={[location.pathname]}
        items={items}
        className="flex-grow"
      />
      <div className="px-4 flex items-center">
        <Switch
          checked={isDarkMode}
          onChange={toggleTheme}
          checkedChildren={<BulbFilled />}
          unCheckedChildren={<BulbOutlined />}
          className="mr-4"
        />
      </div>
    </div>
  );
};

export default Navbar;
