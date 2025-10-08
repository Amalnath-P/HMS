import './App.css';
import { Routes, Route } from 'react-router-dom';
import React from "react";

// Layouts
import ManagerLayout from './components/ManagerLayout';
import UserLayout from './components/UserLayout';
import AdminLayout from './components/AdminLayout';

// User Components
import Dashboard from './components/Dashboard';
import RoomDetails from './components/RoomDetails';
import MyBookings from './components/MyBookings';
import RoomList from './components/RoomList';
import RoomsSection from './components/RoomsSection';
import UserRegister from './components/UserRegister';
import LoginPage from './components/LoginPage';

// Manager Components
import AdmDashboard from './components/AdmDashboard';
import AddRoomPage from './components/AddRoomPage';
import RoomStatusPage from './components/RoomStatusPage';
import CustomerManagementPage from './components/CustomerManagemnetPage';
import AvailableRoomsPage from './components/AvailableRoomsPage';
import CheckInOutPage from './components/CheckingInOutPage';
import AdmRoomList from './components/AdmRoomList';
import CustomerFeedback from './components/CustomerFeedback';

// Admin Components
import AdminDashboard from './components/AdminDashboard';
import AdminBooking from './components/AdminBooking';
import AdminCustomers from './components/AdminCustomers';
import AdminHotelOwner from './components/AdminHotelOwner';
import AdminRooms from './components/AdminRooms';
import AdminProfile from './components/AdminProfile';

function App() {
  return (
    <Routes>
      {/* 🔹 Auth routes (NO navbar / sidebar) */}
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<UserRegister />} />

      {/* 🔹 User routes (NavbarMenu visible) */}
      <Route element={<UserLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/rooms" element={<RoomList />} />
        <Route path="/hotelcard" element={<RoomsSection />} />
        <Route path="/rooms/:id" element={<RoomDetails />} />
        <Route path="/customer" element={<CustomerFeedback />} />
        <Route path="/mybookings" element={<MyBookings />} />
      </Route>

      {/* 🔹 Manager routes (AppNavbar + Sidebar) */}
      <Route element={<ManagerLayout />}>
        <Route path="/dash" element={<AdmDashboard />} />
        <Route path="/manager/add-room" element={<AddRoomPage />} />
        <Route path="/manager/list-room" element={<AdmRoomList />} />
        <Route path="/manager/room-status" element={<RoomStatusPage />} />
        <Route path="/feedbacks" element={<CustomerManagementPage />} />
        <Route path="/availrooms" element={<AvailableRoomsPage />} />
        <Route path="/checkings" element={<CheckInOutPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>

      {/* 🔹 Admin routes (with AdminLayout) */}
      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/adminbookings" element={<AdminBooking />} />
        <Route path="/admincustomers" element={<AdminCustomers />} />
        <Route path="/adminrooms" element={<AdminRooms />} />
        <Route path="/adminhotelowners" element={<AdminHotelOwner />} />
        <Route path="/adminprofile" element={<AdminProfile />} />
      </Route>

      {/* 🔹 Fallback */}
      <Route path="*" element={<h2>404 - Page Not Found</h2>} />
    </Routes>
  );
}

export default App;
