"use client"

import { useState } from "react"
import { Plus, Mail } from "lucide-react"
import AddKidForm from "@/app/components/AddKidForm"

export default function ManageKidsPage() {
  const [activeTab, setActiveTab] = useState<"requests" | "kids">("requests")
  const [showAddKidForm, setShowAddKidForm] = useState(false)

  const handleAddKid = (formData: any) => {
    console.log("New kid data:", formData)
    // Add your logic to save the kid data here
  }

  const pendingRequests = [
    {
      id: 1,
      name: "Yacine Boudiaf",
      age: 5,
      parentEmail: "ahmed.boudiaf@email.com",
      received: "2024-01-14",
    },
    {
      id: 2,
      name: "Nour Belkacem",
      age: 8,
      parentEmail: "samira.belkacem@email.com",
      received: "2024-01-13",
    }
  ]

  const registeredKids = [
    {
      id: 1,
      name: "Imane Benali",
      age: 6,
      parentEmail: "fatima.benali@email.com",
      dateAdded: "2024-01-10"
    },
    {
      id: 2,
      name: "Rania Khelifi",
      age: 7,
      parentEmail: "karim.khelifi@email.com",
      dateAdded: "2024-01-08"
    },
    {
      id: 3,
      name: "Walid Amrane",
      age: 5,
      parentEmail: "said.amrane@email.com",
      dateAdded: "2024-01-05"
    },
    {
      id: 4,
      name: "Aya Chouikh",
      age: 8,
      parentEmail: "laila.chouikh@email.com",
      dateAdded: "2024-01-03"
    },
    {
      id: 5,
      name: "Adel Mansouri",
      age: 6,
      parentEmail: "mohamed.mansouri@email.com",
      dateAdded: "2024-01-01"
    }
  ]

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Tabs */}
        <div className="bg-white rounded-t-2xl shadow-md border-b flex">
          <button
            onClick={() => setActiveTab("requests")}
            className={`px-6 py-4 font-semibold transition-colors relative flex-1 cursor-pointer ${
              activeTab === "requests"
                ? "text-teal-600"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Requests ({pendingRequests.length})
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
            Kids List ({registeredKids.length})
            {activeTab === "kids" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-teal-500 to-blue-500"></div>
            )}
          </button>
        </div>

        {/* Content */}
        <div className="bg-white rounded-b-2xl shadow-md p-6 md:p-8">
          {activeTab === "requests" ? (
            <>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Pending Requests</h2>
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
                        <p className="text-gray-600 text-sm">Age: {request.age} years</p>
                        <p className="text-gray-600 text-sm">Parent: {request.parentEmail}</p>
                        <p className="text-gray-500 text-xs mt-2">
                          Received: {request.received}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-2">
                      <button className="px-3 py-1.5 bg-blue-100 text-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-200 cursor-pointer">
                        View Details
                      </button>
                      <a className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg text-sm hover:bg-gray-200 cursor-pointer"
                        href={`mailto:${request.parentEmail}`}
                      >
                        <Mail className="w-4 h-4 inline mr-1" />
                        Contact
                      </a>
                      <button className="px-3 py-1.5 bg-teal-500 text-white rounded-lg text-sm font-semibold hover:bg-teal-600 ml-auto cursor-pointer">
                        OK
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Registered Kids</h2>
                <button 
                  onClick={() => setShowAddKidForm(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg hover:opacity-90 transition font-semibold cursor-pointer"
                >
                  <Plus className="w-5 h-5" />
                  Add Kid
                </button>
              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-sm">
                  <thead className="bg-gradient-to-r from-teal-500 to-blue-500 text-white">
                    <tr>
                      <th className="text-left py-3 px-4 font-semibold">Name</th>
                      <th className="text-left py-3 px-4 font-semibold">Age</th>
                      <th className="text-left py-3 px-4 font-semibold">Parent Email</th>
                      <th className="text-left py-3 px-4 font-semibold">Date Added</th>
                      <th className="text-left py-3 px-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registeredKids.map((kid) => (
                      <tr
                        key={kid.id}
                        className="border-b border-gray-100 hover:bg-gray-50 transition"
                      >
                        <td className="py-3 px-4 font-medium text-gray-800">{kid.name}</td>
                        <td className="py-3 px-4 text-gray-600">{kid.age} yrs</td>
                        <td className="py-3 px-4 text-gray-600">{kid.parentEmail}</td>
                        <td className="py-3 px-4 text-gray-600">{kid.dateAdded}</td>
                        <td className="py-3 px-4">
                          <div className="flex gap-3">
                            <button className="px-3 py-1 bg-blue-100 text-blue-600 rounded-lg text-xs font-semibold hover:bg-blue-200 cursor-pointer">
                              Edit
                            </button>
                            <button className="px-3 py-1 bg-red-100 text-red-600 rounded-lg text-xs font-semibold hover:bg-red-200 cursor-pointer">
                              Delete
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

      {/* Add Kid Form Modal */}
      {showAddKidForm && (
        <AddKidForm
          onClose={() => setShowAddKidForm(false)}
          onSubmit={handleAddKid}
        />
      )}
    </div>
  )
}