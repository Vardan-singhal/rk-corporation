const statCards = [
  { label: "Categories", value: "—" },
  { label: "Products", value: "—" },
  { label: "Blogs", value: "—" },
  { label: "Gallery Items", value: "—" },
  { label: "Job Openings", value: "—" },
  { label: "New Enquiries", value: "—" },
];

const Dashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#02112B] mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {statCards.map((card) => (
          <div key={card.label} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className="text-2xl font-semibold text-[#02112B] mt-1">{card.value}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-gray-400 mt-6">
        Live counts will populate here once each module is wired up.
      </p>
    </div>
  );
};

export default Dashboard;