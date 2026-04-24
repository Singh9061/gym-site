export default function Classes() {
  const classes = [
    { name: "Strength Training", level: "All Levels", duration: "60 min", description: "Build muscle and increase strength with our comprehensive weight training program." },
    { name: "HIIT", level: "Intermediate", duration: "45 min", description: "High-intensity interval training to burn calories and boost metabolism." },
    { name: "Cardio", level: "All Levels", duration: "45 min", description: "Get your heart pumping with our dynamic cardio sessions." },
    { name: "Yoga", level: "All Levels", duration: "60 min", description: "Find balance and flexibility through our calming yoga classes." },
    { name: "CrossFit", level: "Advanced", duration: "60 min", description: "High-intensity functional fitness with varied workouts." },
    { name: "Spin", level: "All Levels", duration: "45 min", description: "Indoor cycling class for endurance and cardiovascular health." },
    { name: "Boxing", level: "All Levels", duration: "60 min", description: "Learn boxing techniques while getting an incredible workout." },
    { name: "Pilates", level: "All Levels", duration: "50 min", description: "Core-focused exercises for strength and flexibility." },
  ];

  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-bold text-center mb-4">
          Our <span className="text-red-500">Classes</span>
        </h1>
        <p className="text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto">
          From high-intensity workouts to calming yoga sessions, we have something for everyone.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((cls, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-red-500/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold">{cls.name}</h3>
                <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-sm">
                  {cls.level}
                </span>
              </div>
              <p className="text-gray-400 mb-4">{cls.description}</p>
              <div className="flex items-center text-gray-500 text-sm">
                <span className="mr-4">⏱ {cls.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}