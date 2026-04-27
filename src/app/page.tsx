import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/30 via-black to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(239,68,68,0.1),transparent)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-white">Forge Your</span>{" "}
            <span className="text-gradient">Perfect Body</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto">
            State-of-the-art equipment, expert trainers, and a community that pushes you to be your best.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105">
              Start Your Journey
            </Link>
            <Link href="/classes" className="border border-white/20 hover:border-red-500 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all">
              View Classes
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">
            Why Choose <span className="text-red-500">THE ROXX GYM</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Premium Equipment", desc: "Latest fitness technology and top-tier gym equipment" },
              { title: "Expert Trainers", desc: "Certified professionals to guide your fitness journey" },
              { title: "Flexible Hours", desc: "Open 24/7 to fit your schedule" },
            ].map((feature, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-red-500/50 transition-all">
                <h3 className="text-2xl font-bold mb-4 text-red-500">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">
            Our <span className="text-red-500">Classes</span>
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {["Strength Training", "Cardio", "HIIT", "Yoga"].map((cls, i) => (
              <div key={i} className="bg-black border border-white/10 p-6 rounded-xl text-center hover:border-red-500 transition-all cursor-pointer">
                <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💪</span>
                </div>
                <h3 className="text-xl font-semibold">{cls}</h3>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/classes" className="inline-block border border-red-500 text-red-500 px-6 py-3 rounded-lg hover:bg-red-500 hover:text-white transition-all">
              View All Classes
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-red-600 to-red-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Life?</h2>
          <p className="text-xl mb-8 text-red-100">Join IronForge today and get your first month at 50% off!</p>
          <Link href="/contact" className="inline-block bg-white text-red-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all">
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
}
