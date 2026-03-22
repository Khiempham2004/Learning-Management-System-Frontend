import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
const AdminDashboard = () => {
  const starts = [
    { title: "Enrolled Courses", value: 4, color: "text-blue-500" },
    { title: "Completed Lessons", value: 32, color: "text-green-500" },
    { title: "Certificates", value: 2, color: "text-orange-500" },
    { title: "Learning Hours", value: "48h", color: "text-purple-500" },
  ];

  const courses = [
    { name: "React JS Course", progress: 60 },
    { name: "NodeJS API", progress: 40 },
  ];

  return (
    <div>
      <div className="min-h-screen bg-[#f3f6fb] flex">
        <div className="w-64 bg-white shadow-xl p-6 hidden md:block">
          <h2 className="text-2xl font-bold mb-8 text-blue-600"></h2>
          <ul className="space-y-4 top-6 text-gray-600 mt-24 flex flex-col gap-4 text-xl">
            <Link to="/admin">
              <li className="hover:text-blue-500 cursor-pointer">
                Admin Dashboard
              </li>
            </Link>

            <Link to="/courses">
              <li className="hover:text-blue-500 cursor-pointer">My Courses</li>
            </Link>
            <Link to="/schedule">
              <li className="hover:text-blue-500 cursor-pointer">Schedule</li>
            </Link>
            <Link to="/enrollment">
              <li className="hover:text-blue-500 cursor-pointer">Enrollment</li>
            </Link>
          </ul>
        </div>

        <div className="flex-1 p-20 ">
          <div className="flex justify-between items-center mb-6 mt-8">
            <h1 className="text-3xl font-bold">Student Dashboard</h1>
            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {starts.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-white p-5 rounded-2xl shadow-md"
              >
                <p className="text-gray-500">{item.title}</p>
                <h2 className={`text-2xl font-bold ${item.color}`}>
                  {item.value}
                </h2>
              </motion.div>
            ))}
          </div>

          {/* Courses */}
          <div className="mt-10 bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">My Courses</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {courses.map((course, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.02 }}
                  className="border p-4 rounded-xl"
                >
                  <h3 className="font-semibold">{course.name}</h3>
                  <p className="text-sm text-gray-500">
                    Progress: {course.progress}%
                  </p>
                  <div className="w-full bg-gray-200 h-2 rounded mt-2">
                    <div
                      className="bg-blue-500 h-2 rounded"
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Schedule */}
          <div className="mt-10 bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">Weekly Schedule</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b">
                    <th className="p-2">Course</th>
                    <th className="p-2">Instructor</th>
                    <th className="p-2">Date</th>
                    <th className="p-2">Time</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-2">React JS</td>
                    <td className="p-2">John Doe</td>
                    <td className="p-2">Monday</td>
                    <td className="p-2">09:00 AM</td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-2">NodeJS</td>
                    <td className="p-2">David</td>
                    <td className="p-2">Wednesday</td>
                    <td className="p-2">02:00 PM</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
