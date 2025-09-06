export default function HeroSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-gray-100 p-4">
        <h2 className="text-xl font-bold">Main Story</h2>
        <p>Big headline story with image and summary.</p>
      </div>
      <div className="grid grid-cols-1 gap-2">
        <div className="bg-gray-100 p-2">Side Story 1</div>
        <div className="bg-gray-100 p-2">Side Story 2</div>
        <div className="bg-gray-100 p-2">Side Story 3</div>
      </div>
    </section>
  );
}