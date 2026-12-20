import React from "react";
import StudentCard from "./StudentCard";

function App() {
  const students = [
    {
      name: "Aryan Mehta",
      studentClass: "10th Grade",
      percentage: 92,
      image: "https://randomuser.me/api/portraits/men/11.jpg",
      schoolName: "Greenfield Public School"
    },
    {
      name: "Simran Kaur",
      studentClass: "12th Grade",
      percentage: 85,
      image: "https://randomuser.me/api/portraits/women/21.jpg",
      schoolName: "Bluebell Academy"
    },
    {
      name: "Rahul Sharma",
      studentClass: "9th Grade",
      percentage: 76,
      image: "https://randomuser.me/api/portraits/men/31.jpg",
      schoolName: "Delhi Public School"
    },
    {
      name: "Isha Verma",
      studentClass: "11th Grade",
      percentage: 95,
      image: "https://randomuser.me/api/portraits/women/41.jpg",
      schoolName: "Springfield School"
    },
    {
      name: "Mohit Desai",
      studentClass: "10th Grade",
      percentage: 88,
      image: "https://randomuser.me/api/portraits/men/51.jpg",
      schoolName: "Oakridge International"
    },
    {
      name: "Anjali Rana",
      studentClass: "12th Grade",
      percentage: 91,
      image: "https://randomuser.me/api/portraits/women/61.jpg",
      schoolName: "Sunshine Convent"
    },
    {
      name: "Devansh Patel",
      studentClass: "9th Grade",
      percentage: 82,
      image: "https://randomuser.me/api/portraits/men/71.jpg",
      schoolName: "Mount Carmel School"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">🏫 Student Cards</h1>
      <div className="flex gap-3 justify-items-center">
        {students.map((student, index) => (
          <StudentCard key={index} {...student} />
        ))}
      </div>
    </div>
  );
}

export default App;
