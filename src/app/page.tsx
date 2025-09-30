import Image from "next/image";

export default function HomePage() {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold mb-4">Welcome to BusinessCo</h2>
      <p className="text-lg mb-6">Providing innovative business solutions for your growth.</p>
      <Image
        src="/office1.jpeg"
        alt="Our Office"
        width={800}
        height={400}
        className="mx-auto rounded-lg shadow-lg"
      />
      <div className="mt-6">
        <a
          href="/contact"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}
