// src/pages/admin/AdminDashboard.jsx
import DashboardLayout from "../../layouts/DashboardLayout";

const menuItems = [
  { label: "Register Doctor", path: "/admin/register-doctor" },
  { label: "Register Patient", path: "/admin/register-patient" },
  { label: "Departments", path: "/admin/departments" },
  { label: "Blood Bank", path: "/admin/blood-bank" },
  { label: "Feedback", path: "/admin/feedback" },
];

const AdminDashboard = () => {
  return (
    <DashboardLayout menuItems={menuItems}>
      <h2 className="text-2xl font-bold mb-4">Welcome Admin</h2>
      <p className="text-gray-600">Here you can manage doctors, patients, and more.</p>
    </DashboardLayout>
  );
};

export default AdminDashboard;
