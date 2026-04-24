export default function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "$29",
      period: "/month",
      features: ["Gym access", "Locker room access", "Free parking"],
      popular: false,
    },
    {
      name: "Pro",
      price: "$59",
      period: "/month",
      features: ["Gym access", "All classes included", "Locker room access", "Free parking", "1 personal training session"],
      popular: true,
    },
    {
      name: "Elite",
      price: "$99",
      period: "/month",
      features: ["24/7 gym access", "All classes included", "Private locker", "Free parking", "4 personal training sessions", "Nutrition consultation"],
      popular: false,
    },
  ];

  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-bold text-center mb-4">
          Membership <span className="text-red-500">Plans</span>
        </h1>
        <p className="text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto">
          Choose the plan that fits your fitness goals. All plans include access to our facilities.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative bg-white/5 border ${plan.popular ? 'border-red-500' : 'border-white/10'} p-8 rounded-2xl hover:border-red-500/50 transition-all ${plan.popular ? 'scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold">{plan.price}</span>
                <span className="text-gray-400">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center text-gray-300">
                    <span className="text-green-500 mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-lg font-semibold transition-all ${plan.popular ? 'bg-red-500 hover:bg-red-600 text-white' : 'border border-white/20 hover:border-red-500 text-white'}`}>
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}