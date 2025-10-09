"use client"

import { useState } from "react"
import { Plus, Mail } from "lucide-react"
import AddKidForm from "@/app/components/AddKidForm"

export default function ManageKidsPage() {
  const [activeTab, setActiveTab] = useState<"requests" | "kids">("requests")
  const [showAddKidForm, setShowAddKidForm] = useState(false)

  const handleAddKid = (formData: any) => {
    // Handle adding a new kid here
  }

  const pendingRequests = [
    {
      id: 1,
      name: "ياسين بودياف",
      age: 5,
      parentEmail: "ahmed.boudiaf@email.com",
      received: "2024-01-14",
    },
    {
      id: 2,
      name: "نور بلقاسم",
      age: 8,
      parentEmail: "samira.belkacem@email.com",
      received: "2024-01-13",
    }
  ]

  const registeredKids = [
    {
      id: 1,
      name: "إيمان بن علي",
      age: 6,
      parentEmail: "fatima.benali@email.com",
      dateAdded: "2024-01-10"
    },
    {
      id: 2,
      name: "رانية خليفي",
      age: 7,
      parentEmail: "karim.khelifi@email.com",
      dateAdded: "2024-01-08"
    },
    {
      id: 3,
      name: "وليد عمران",
      age: 5,
      parentEmail: "said.amrane@email.com",
      dateAdded: "2024-01-05"
    },
    {
      id: 4,
      name: "آية شويخ",
      age: 8,
      parentEmail: "laila.chouikh@email.com",
      dateAdded: "2024-01-03"
    },
    {
      id: 5,
      name: "عادل منصوري",
      age: 6,
      parentEmail: "mohamed.mansouri@email.com",
      dateAdded: "2024-01-01"
    }
  ]

  return (
    <div dir="rtl" className="p-4 md:p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">

        {/* tabs */}
        <div className="bg-white rounded-t-2xl shadow-md border-b flex">
          <button
            onClick={() => setActiveTab("requests")}
            className={`px-6 py-4 font-semibold transition-colors relative flex-1 cursor-pointer ${
              activeTab === "requests"
                ? "text-teal-600"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            الطلبات المعلقة ({pendingRequests.length})
            {activeTab === "requests" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-teal-500 to-blue-500"></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab("kids")}
            className={`px-6 py-4 font-semibold transition-colors relative flex-1 cursor-pointer ${
              activeTab === "kids"
                ? "text-teal-600"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            قائمة الأطفال ({registeredKids.length})
            {activeTab === "kids" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-teal-500 to-blue-500"></div>
            )}
          </button>
        </div>

        {/* content */}
        <div className="bg-white rounded-b-2xl shadow-md p-6 md:p-8">
          {activeTab === "requests" ? (
            <>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">الطلبات المعلقة</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {pendingRequests.map((request) => (
                  <div
                    key={request.id}
                    className="bg-gradient-to-br from-teal-50 to-blue-50 border border-gray-100 rounded-xl p-6 hover:shadow-lg transition"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-800 mb-1">
                          {request.name}
                        </h3>
                        <p className="text-gray-600 text-sm">العمر: {request.age} سنوات</p>
                        <p className="text-gray-600 text-sm">ولي الأمر: {request.parentEmail}</p>
                        <p className="text-gray-500 text-xs mt-2">
                          تم الاستلام في: {request.received}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-2">
                      <button className="px-3 py-1.5 bg-blue-100 text-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-200 cursor-pointer">
                        عرض التفاصيل
                      </button>
                      <a
                        className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg text-sm hover:bg-gray-200 cursor-pointer"
                        href={`mailto:${request.parentEmail}`}
                      >
                        <Mail className="w-4 h-4 inline ml-1" />
                        تواصل
                      </a>
                      <button className="px-3 py-1.5 bg-teal-500 text-white rounded-lg text-sm font-semibold hover:bg-teal-600 mr-auto cursor-pointer">
                        موافق
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">الأطفال المسجلون</h2>
                <button 
                  onClick={() => setShowAddKidForm(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg hover:opacity-90 transition font-semibold cursor-pointer"
                >
                  <Plus className="w-5 h-5" />
                  إضافة طفل
                </button>
              </div>

              {/* الجدول */}
              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-sm">
                  <thead className="bg-gradient-to-r from-teal-500 to-blue-500 text-white">
                    <tr>
                      <th className="text-right py-3 px-4 font-semibold">الاسم</th>
                      <th className="text-right py-3 px-4 font-semibold">العمر</th>
                      <th className="text-right py-3 px-4 font-semibold">بريد الولي</th>
                      <th className="text-right py-3 px-4 font-semibold">تاريخ الإضافة</th>
                      <th className="text-right py-3 px-4 font-semibold">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registeredKids.map((kid) => (
                      <tr
                        key={kid.id}
                        className="border-b border-gray-100 hover:bg-gray-50 transition"
                      >
                        <td className="py-3 px-4 font-medium text-gray-800">{kid.name}</td>
                        <td className="py-3 px-4 text-gray-600">{kid.age} سنوات</td>
                        <td className="py-3 px-4 text-gray-600">{kid.parentEmail}</td>
                        <td className="py-3 px-4 text-gray-600">{kid.dateAdded}</td>
                        <td className="py-3 px-4">
                          <div className="flex gap-3 justify-end">
                            <button className="px-3 py-1 bg-blue-100 text-blue-600 rounded-lg text-xs font-semibold hover:bg-blue-200 cursor-pointer">
                              تعديل
                            </button>
                            <button className="px-3 py-1 bg-red-100 text-red-600 rounded-lg text-xs font-semibold hover:bg-red-200 cursor-pointer">
                              حذف
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>

      {/* add kid form*/}
      {showAddKidForm && (
        <AddKidForm
          onClose={() => setShowAddKidForm(false)}
          onSubmit={handleAddKid}
        />
      )}
    </div>
  )
}
