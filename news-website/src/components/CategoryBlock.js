// components/CategoryBlock.js

export default function CategoryBlock({ title, stories }) {
  return (
    <section>
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {stories.map((story, index) => (
          <div key={index} className="bg-white p-2 shadow">
            <h3 className="font-bold">{story.headline}</h3>
            <p>{story.summary}</p>
          </div>
        ))}
      </div>
    </section>
  );
}