"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import { Pencil, Trash2, CheckCircle } from "lucide-react";

export default function DonorTable() {
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("2026");
  const [village, setVillage] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [editDonor, setEditDonor] = useState<any>(null);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [confirmApprove, setConfirmApprove] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    fatherName: "",
    village: "",
    amount: "",
  });

  const [donors, setDonors] = useState([
    {
      id: 1,
      name: "Amit Kumar",
      fatherName: "Ramesh Kumar",
      village: "Medinipur",
      amount: 10000,
      year: 2026,
      paid: false,
      date: "12 Mar 2026",
    },
    {
      id: 2,
      name: "Rahul Das",
      fatherName: "Suresh Das",
      village: "Kharagpur",
      amount: 5000,
      year: 2025,
      paid: true,
      date: "11 Feb 2025",
    },
    {
      id: 3,
      name: "Monika Biswas",
      fatherName: "Suresh Das",
      village: "Kharagpur",
      amount: 5000,
      year: 2026,
      paid: false,
      date: "11 Feb 2026",
    },
    {
      id: 4,
      name: "Shyamal Biswas",
      fatherName: "Suresh Das",
      village: "Kharagpur",
      amount: 5000,
      year: 2026,
      paid: false,
      date: "11 Feb 2026",
    },
  ]);

  // Admin approve payment
  const approvePayment = (id: number) => {
    const updated = donors.map((d) => (d.id === id ? { ...d, paid: true } : d));
    setDonors(updated);

    // Later call API
    // await fetch(`/api/donors/${id}/approve`, { method: "PATCH" });
  };

  // Filter Logic
  const filteredDonors = donors.filter((d) => {
    return (
      d.name.toLowerCase().includes(search.toLowerCase()) &&
      (village === "" || d.village === village) &&
      (year === "all" || d.year.toString() === year)
    );
  });

  const villages = [...new Set(donors.map((d) => d.village))];

  return (
    <>
      <div className="flex h-screen overflow-hidden">
        <Sidebar open={false} setOpen={() => {}} />

        <div className="flex-1 flex flex-col">
          <Topbar onMenuClick={() => {}} />

          <div className="p-6 bg-gray-100 min-h-screen">
            <div className="bg-white rounded-xl shadow p-5">
              {/* Header Filters */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between mb-4">
                <input
                  placeholder="Search donor..."
                  className="border p-2 rounded w-60"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                <select
                  className="border p-2 rounded"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                >
                  <option value="">All Villages</option>
                  {villages.map((v, i) => (
                    <option key={i}>{v}</option>
                  ))}
                </select>

                <select
                  className="border p-2 rounded"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                >
                  <option value="all">All Years</option>
                  <option value="2026">2026</option>
                  <option value="2025">2025</option>
                  <option value="2024">2024</option>
                </select>

                <button
                  onClick={() => {
                    setEditDonor(null);
                    setOpenModal(true);
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  + Add Donor
                </button>
              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-lg ">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-3 text-left">Name</th>
                      <th className="p-3 text-left">Father</th>
                      <th className="p-3 text-left">Village</th>
                      <th className="p-3 text-left">Amount</th>
                      <th className="p-3 text-left">Year</th>
                      <th className="p-3 text-left">Status</th>
                      <th className="p-3 text-left">Date</th>
                      <th className="p-3 text-left">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredDonors.map((d) => (
                      <tr key={d.id} className="border-b hover:bg-gray-50">
                        <td className="p-3 font-medium">{d.name}</td>
                        <td className="p-3">{d.fatherName}</td>
                        <td className="p-3">{d.village}</td>
                        <td className="p-3 font-semibold">₹{d.amount}</td>
                        <td className="p-3">{d.year}</td>

                        <td className="p-3">
                          {d.paid ? (
                            <span className="text-green-600 flex items-center gap-1">
                              <CheckCircle size={16} />
                              Paid
                            </span>
                          ) : (
                            <button
                              onClick={() => setConfirmApprove(d.id)}
                              className="bg-yellow-500 text-white px-2 py-1 rounded text-xs"
                            >
                              Approve
                            </button>
                          )}
                        </td>

                        <td className="p-3">{d.date}</td>

                        <td className="p-3 flex gap-3">
                          <button
                            onClick={() => {
                              setEditDonor(d);
                              setForm(d as any);
                              setOpenModal(true);
                            }}
                            className="text-blue-600"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            onClick={() => setConfirmDelete(d.id)}
                            className="text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex justify-end mt-4 gap-2">
                <button className="border px-3 py-1 rounded">Prev</button>
                <button className="border px-3 py-1 rounded bg-blue-600 text-white">
                  1
                </button>
                <button className="border px-3 py-1 rounded">Next</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {openModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4">
              {editDonor ? "Edit Donor" : "Add Donor"}
            </h2>

            <div className="space-y-3">
              <input
                placeholder="Name"
                className="border p-2 w-full rounded"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <input
                placeholder="Father Name"
                className="border p-2 w-full rounded"
                value={form.fatherName}
                onChange={(e) =>
                  setForm({ ...form, fatherName: e.target.value })
                }
              />

              <input
                placeholder="Village"
                className="border p-2 w-full rounded"
                value={form.village}
                onChange={(e) => setForm({ ...form, village: e.target.value })}
              />

              <input
                placeholder="Amount"
                type="number"
                className="border p-2 w-full rounded"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
              />
            </div>

            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => setOpenModal(false)}
                className="border px-4 py-2 rounded"
              >
                Cancel
              </button>

              <button className="bg-blue-600 text-white px-4 py-2 rounded">
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl">
            <h2 className="font-semibold mb-4">
              Are you sure you want to delete?
            </h2>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="border px-4 py-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  setDonors(donors.filter((d) => d.id !== confirmDelete));
                  setConfirmDelete(null);
                }}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmApprove && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl">
            <h2 className="font-semibold mb-4">Approve this payment?</h2>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmApprove(null)}
                className="border px-4 py-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  approvePayment(confirmApprove);
                  setConfirmApprove(null);
                }}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
