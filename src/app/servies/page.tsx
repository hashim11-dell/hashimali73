export default function ServicesPage() {
  const services = [
    { id: 1, name: "Business Strategy", description: "Tailored strategies to grow your business." },
    { id: 2, name: "Marketing Solutions", description: "Innovative marketing campaigns that work." },
    { id: 3, name: "Operational Consulting", description: "Optimize operations for maximum efficiency." },
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Our Services</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((service) => (
          <div key={service.id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
