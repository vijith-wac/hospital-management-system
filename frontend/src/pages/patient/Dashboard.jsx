// src/pages/patient/PatientDashboard.jsx
import DashboardLayout from "../../layouts/DashboardLayout";

const menuItems = [
  { label: "Book Appointment", path: "/patient/book" },
  { label: "My Profile", path: "/patient/profile" },
  { label: "Purchase Blood", path: "/patient/blood" },
  { label: "Feedback", path: "/patient/feedback" },
];

const PatientDashboard = () => {
  return (
    <DashboardLayout menuItems={menuItems}>
      <h2 className="text-2xl font-bold mb-4">Welcome Patient</h2>
      <p className="text-gray-600">Manage your appointments and activities here.</p>
    </DashboardLayout>
  );
};

export default PatientDashboard;
