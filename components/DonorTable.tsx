export default function DonorTable() {
  const donors = [
    {
      name: "Amit Kumar",
      amount: "₹10,000",
      date: "12 May 2024",
      status: "Verified",
    },
    {
      name: "Priya Singh",
      amount: "₹5,000",
      date: "10 Apr 2024",
      status: "Pending",
    },
    {
      name: "Rahul Verma",
      amount: "₹15,000",
      date: "28 Mar 2024",
      status: "Verified",
    },
    {
      name: "Sanjay Das",
      amount: "₹7,500",
      date: "01 Mar 2024",
      status: "Verified",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b">
        <h3 className="font-semibold text-lg">Guest Donors</h3>
        <button className="text-sm bg-blue-600 text-white px-4 py-1 rounded-lg">
          View All
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-gray-500 text-sm border-b">
              <th className="text-left p-4">Donor</th>
              <th className="text-left p-4">Amount</th>
              <th className="text-left p-4">Date</th>
              <th className="text-left p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {donors.map((d, i) => (
              <tr
                key={i}
                className="border-b hover:bg-gray-50 transition"
              >
                {/* Donor Info */}
                <td className="p-4 flex items-center gap-3">
                  <div className="w-9 h-9 bg-blue-500 text-white flex items-center justify-center rounded-full font-semibold">
                    {d.name.charAt(0)}
                  </div>
                  <span className="font-medium">{d.name}</span>
                </td>

                {/* Amount */}
                <td className="p-4 font-semibold text-green-600">
                  {d.amount}
                </td>

                {/* Date */}
                <td className="p-4 text-gray-600">{d.date}</td>

                {/* Status */}
                <td className="p-4">
                  <span
                    className={`px-3 py-1 text-xs rounded-full ${
                      d.status === "Verified"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {d.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}