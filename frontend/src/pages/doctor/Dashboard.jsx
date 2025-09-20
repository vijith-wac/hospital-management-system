// src/pages/doctor/DoctorDashboard.jsx
import DashboardLayout from "../../layouts/DashboardLayout";

const menuItems = [
  { label: "Appointments", path: "/doctor/appointments" },
  { label: "My Profile", path: "/doctor/profile" },
];

const DoctorDashboard = () => {
  return (
    <DashboardLayout menuItems={menuItems}>
      <h2 className="text-2xl font-bold mb-4">Welcome Doctor</h2>
      <p className="text-gray-600">View and manage your appointments here.</p>
    </DashboardLayout>
  );
};

export default DoctorDashboard;
