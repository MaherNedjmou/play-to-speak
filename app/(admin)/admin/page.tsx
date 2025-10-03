"use client"

import { useState } from "react"
import { Users, Mail, Calendar, UserPlus, FileText } from "lucide-react"
import Link from "next/link"
import AddKidForm from "@/app/components/AddKidForm"

export default function AdminDashboardPage() {
  const [isAddKidModalOpen, setIsAddKidModalOpen] = useState(false)

  const stats = [
    {
      title: "Total Kids",
      value: "5",
      icon: Users,
      color: "bg-blue-500",
      lightColor: "bg-blue-50"
    },
    {
      title: "Pending Requests",
      value: "2",
      icon: Mail,
      color: "bg-orange-500",
      lightColor: "bg-orange-50"
    },
    {
      title: "Active This Week",
      value: "3",
      icon: Calendar,
      color: "bg-teal-500",
      lightColor: "bg-teal-50"
    }
  ]

  const notifications = [
    {
      icon: Mail,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      text: "New request received from Sarah Johnson",
      time: "2 minutes ago"
    },
    {
      icon: UserPlus,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      text: "Kid profile updated: Emma Wilson",
      time: "1 hour ago"
    },
    {
      icon: Mail,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      text: "New request received from Michael Chen",
      time: "3 hours ago"
    },
    {
      icon: FileText,
      iconBg: "bg-teal-100",
      iconColor: "text-teal-600",
      text: "Monthly report generated successfully",
      time: "1 day ago"
    }
  ]

  const quickActions = [
    {
      title: "Add New Kid",
      icon: UserPlus,
      color: "bg-blue-500",
      lightColor: "bg-blue-50",
      onClick: () => setIsAddKidModalOpen(true)
    },
    {
      title: "Review Requests",
      icon: Mail,
      color: "bg-orange-500",
      lightColor: "bg-orange-50",
      href: "/admin/kids"
    },
    {
      title: "Kids List",
      icon: Users,
      color: "bg-teal-500",
      lightColor: "bg-teal-50",
      href: "/admin/kids"
    }
  ]

  const handleFormSubmit = (formData: any) => {
    console.log("Form submitted:", formData)
    // Handle form submission here
  }

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen max-w-7xl mx-auto">
      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-600 text-sm mb-2">{stat.title}</p>
                <h3 className="text-4xl font-bold text-gray-800">{stat.value}</h3>
              </div>
              <div className={`${stat.color} w-14 h-14 rounded-xl flex items-center justify-center`}>
                <stat.icon className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Recent Notifications */}
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Notifications</h2>
          <div className="space-y-4">
            {notifications.map((notification, index) => (
              <div key={index} className="flex items-start gap-3 hover:bg-gray-50 p-3 rounded-lg transition cursor-pointer">
                <div className={`${notification.iconBg} w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <notification.icon className={`w-5 h-5 ${notification.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-800 text-sm font-medium">{notification.text}</p>
                  <p className="text-gray-500 text-xs mt-1">{notification.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, index) => {
              if (action.onClick) {
                return (
                  <button
                    key={index}
                    onClick={action.onClick}
                    className={`${action.lightColor} rounded-2xl p-6 hover:shadow-md transition cursor-pointer group flex flex-col items-start`}
                  >
                    <div className={`${action.color} w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <action.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-gray-800 font-semibold text-sm ">{action.title}</h3>
                  </button>
                )
              }
              
              return (
                <Link
                  key={index}
                  href={action.href}
                  className={`${action.lightColor} rounded-2xl p-6 hover:shadow-md transition cursor-pointer group`}
                >
                  <div className={`${action.color} w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-gray-800 font-semibold text-sm ">{action.title}</h3>
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      {/* Add Kid Modal */}
      {isAddKidModalOpen && (
        <AddKidForm 
          onClose={() => setIsAddKidModalOpen(false)}
          onSubmit={handleFormSubmit}
        />
      )}
    </div>
  )
}