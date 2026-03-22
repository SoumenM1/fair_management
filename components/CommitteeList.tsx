export default function CommitteeList() {
  const members = [
    {
      name: "Rajesh Sen",
      role: "President",
      image: "https://i.pravatar.cc/150?img=12",
    },
    {
      name: "Anita Das",
      role: "Secretary",
      image: "https://i.pravatar.cc/150?img=32",
    },
    {
      name: "Suresh Pal",
      role: "Treasurer",
      image: "https://i.pravatar.cc/150?img=45",
    },
    {
      name: "Meena Roy",
      role: "Member",
      image: "https://i.pravatar.cc/150?img=20",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm ">
      {/* Header */}
      <div className="flex justify-between items-center p-5 border-b">
        <h3 className="font-semibold text-lg">Committee Members</h3>
        <button className="text-sm bg-blue-600 text-white px-4 py-1 rounded-lg">
          Manage
        </button>
      </div>

      {/* Members */}
      <div className="p-5 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {members.map((m, i) => (
          <div
            key={i}
            className="bg-gray-50 rounded-xl p-4 text-center hover:shadow-md transition"
          >
            <img
              src={m.image}
              alt={m.name}
              className="w-16 h-16 rounded-full mx-auto object-cover"
            />

            <p className="mt-3 font-semibold">{m.name}</p>

            <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
              {m.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}