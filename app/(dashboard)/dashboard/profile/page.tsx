"use client";
import React, { useState } from 'react';
import { User, Camera, Award, Gamepad2, Flame, BookOpen, Edit2 } from 'lucide-react';

const Page = () => {
  const [profileData, setProfileData] = useState({
    firstname: "Ahmed",
    lastname: "Benali",
    age: 5,
    parentname: "Sami",
    phone: "123456789",
    email: "sami25@gmail.com",
  });

  const stats = [
    {
      icon: Award,
      label: "Total Stickers",
      description: "Stickers earned",
      value: 4,
      bgColor: "bg-teal-100",
      iconColor: "text-teal-600",
      valueColor: "text-teal-600"
    },
    {
      icon: Gamepad2,
      label: "Games Played",
      description: "Total sessions",
      value: 23,
      bgColor: "bg-orange-100",
      iconColor: "text-orange-600",
      valueColor: "text-orange-600"
    },
    {
      icon: BookOpen,
      label: "Words Learned",
      description: "New vocabulary",
      value: 47,
      bgColor: "bg-cyan-100",
      iconColor: "text-cyan-600",
      valueColor: "text-cyan-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800">My Profile</h1>
        <p className="text-xl text-gray-600">This is all about amazing you!</p>
      </div>

      {/* Profile Card */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="bg-gradient-to-r from-teal-500 to-teal-400 rounded-3xl shadow-2xl p-8 relative overflow-hidden">

          <div className="relative flex items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-32 h-32 bg-gray-300 rounded-full flex items-center justify-center text-6xl shadow-xl border-4 border-white">
              
              </div>
              <button className="absolute bottom-0 right-0 bg-orange-500 p-2 rounded-full text-white hover:bg-orange-600 transition shadow-lg">
                <Camera className="w-4 h-4" />
              </button>
            </div>

            {/* User Info */}
            <div className="flex-1">
              <h2 className="text-4xl font-bold text-white mb-2">{profileData.firstname}</h2>
              <h2 className="text-4xl font-bold text-white mb-2">{profileData.lastname}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Personal Info Card */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Personal Info</h3>

          <div className="space-y-1">
            {/* Name */}
            <div className="p-2 ">
              <label className="block text-sm font-bold text-gray-500">Full Name</label>
              <p className="text-lg text-gray-800 font-semibold">{profileData.firstname} {profileData.lastname}</p>
            </div>

            {/* Age */}
            <div className="p-2">
              <label className="block text-sm font-bold text-gray-500">Age</label>
              <p className="text-lg text-gray-800 font-semibold">{profileData.age} years old</p>
            </div>

            {/* Parent Name */}
            <div className="p-2">
              <label className="block text-sm font-bold text-gray-500">Parent Name</label>
              <p className="text-lg text-gray-800 font-semibold">{profileData.parentname}</p>
            </div>

            {/* Phone */}
            <div className="p-2">
              <label className="block text-sm font-bold text-gray-500">Parent Phone</label>
              <p className="text-lg text-gray-800 font-semibold">{profileData.phone}</p>
            </div>

            {/* Email */}
            <div className="p-2">
              <label className="block text-sm font-bold text-gray-500">Parent Email</label>
              <p className="text-lg text-gray-800 font-semibold">{profileData.email}</p>
            </div>
          </div>
        </div>

        {/* Quick Stats Card */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Quick Stats</h3>
          <div className="space-y-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className={`${stat.bgColor} rounded-2xl p-5 flex items-center justify-between hover:scale-105 transition-transform duration-300`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`${stat.iconColor} bg-white p-3 rounded-xl shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 text-lg">{stat.label}</p>
                      <p className="text-sm text-gray-600">{stat.description}</p>
                    </div>
                  </div>
                  <div className={`text-4xl font-bold ${stat.valueColor}`}>
                    {stat.value}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Page;