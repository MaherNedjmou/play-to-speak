"use client";
import React, { useState } from 'react';
import { Camera, Star, Gamepad2, BookOpen, X } from 'lucide-react';

const Page = () => {
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState("https://api.dicebear.com/7.x/big-smile/svg?seed=Ahmed");
  
  const [profileData, setProfileData] = useState({
    firstname: "Ahmed",
    lastname: "Benali",
    age: 5,
    parentname: "Sami",
    phone: "123456789",
    email: "sami25@gmail.com",
  });

  const avatars = [
    "https://api.dicebear.com/7.x/big-smile/svg?seed=Ahmed",
    "https://api.dicebear.com/7.x/big-smile/svg?seed=Felix",
    "https://api.dicebear.com/7.x/big-smile/svg?seed=Aneka",
    "https://api.dicebear.com/7.x/big-smile/svg?seed=Luna",
    "https://api.dicebear.com/7.x/big-smile/svg?seed=Max",
    "https://api.dicebear.com/7.x/big-smile/svg?seed=Sophie",
    "https://api.dicebear.com/7.x/big-smile/svg?seed=Oliver",
    "https://api.dicebear.com/7.x/big-smile/svg?seed=Emma"
  ];

  const stats = [
    {
      icon: Star,
      label: "Total Stars",
      description: "Stars earned",
      value: 4,
      bgColor: "bg-teal-100",
      iconColor: "text-teal-600",
      valueColor: "text-teal-600"
    },
    {
      icon: Gamepad2,
      label: "Games Played",
      description: "Total sessions",
      value: 5,
      bgColor: "bg-orange-100",
      iconColor: "text-orange-600",
      valueColor: "text-orange-600"
    },
    {
      icon: BookOpen,
      label: "Words Learned",
      description: "New vocabulary",
      value: 17,
      bgColor: "bg-cyan-100",
      iconColor: "text-cyan-600",
      valueColor: "text-cyan-600"
    }
  ];

  const handleAvatarSelect = (avatar: string) => {
    setSelectedAvatar(avatar);
    setIsAvatarModalOpen(false);
  };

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
              <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center shadow-xl border-4 border-white overflow-hidden">
                <img src={selectedAvatar} alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <button 
                onClick={() => setIsAvatarModalOpen(true)}
                className="absolute bottom-0 right-0 bg-orange-500 p-2 rounded-full text-white hover:bg-orange-600 hover:cursor-pointer transition shadow-lg"
              >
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

      {/* Avatar Selection Modal */}
      {isAvatarModalOpen && (
        <div className="fixed inset-0 bg-white/30 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-8 relative animate-scale-in">
            {/* Close Button */}
            <button
              onClick={() => setIsAvatarModalOpen(false)}
              className="absolute top-4 right-4 bg-gray-200 hover:bg-gray-300 hover:cursor-pointer rounded-full p-2 transition"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>

            {/* Modal Header */}
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-2">
                Choose Your Avatar!
              </h2>
              <p className="text-gray-600">Pick a fun avatar that represents you!</p>
            </div>

            {/* Avatar Grid */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              {avatars.map((avatar, index) => (
                <button
                  key={index}
                  onClick={() => handleAvatarSelect(avatar)}
                  className={`bg-teal-100 hover:cursor-pointer rounded-2xl p-4 transition-all duration-300 hover:scale-110 overflow-hidden ${
                    selectedAvatar === avatar ? 'ring-4 ring-orange-500 scale-105' : ''
                  }`}
                >
                  <img src={avatar} alt={`Avatar ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

          </div>
        </div>
      )}


    </div>
  );
};

export default Page;