import BreakingNewsTicker from '../components/BreakingNewsTicker';
import HeroSection from '../components/HeroSection';
import CategoryBlock from '../components/CategoryBlock';
import VideoSection from '../components/VideoSection';

export default function Home() {
  const postSummaries = [
    {
      headline: 'Election Results Announced',
      summary: 'The ruling party secures majority.',
    },
    {
      headline: 'New Policy Introduced',
      summary: 'Government rolls out new education reforms.',
    },
    {
      headline: 'Hypersonic Breakthrough',
      summary: 'Criticism over budget allocations.',
    },
  ];

  return (
    <main className="p-4 space-y-8">
      {/* Breaking News Ticker */}
      <BreakingNewsTicker />

      {/* Hero Section */}
      <HeroSection />

      {/* Category Blocks */}
      <CategoryBlock title="Politics" stories={postSummaries} />

      {/* Video Section */}
      <section>
        <h2 className="text-lg font-semibold">Videos</h2>
        <iframe
          width="100%"
          height="315"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
       className="min-w-[200px] bg-gray-200 p-2">Columnist 2
        </iframe>
      </section>

      {/* Columnists Section */}
          <div className="min-w-[200px] bg-gray-200 p-2">Columnist 3</div>
        
      

      {/* Newsletter Signup */}
      <section className="bg-blue-100 p-4 text-center">
        <h2 className="text-lg font-semibold">Subscribe to our Newsletter</h2>
        <input
          type="email"
          placeholder="Enter your email"
          className="p-2 border rounded"
        />
        <button className="ml-2 p-2 bg-blue-600 text-white rounded">
          Subscribe
        </button>
      </section>
    </main>
  );
}