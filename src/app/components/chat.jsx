import ChatPreview from './ChatPreview';

export default function HeroSection() {
  return (
    <section id="hero" className="bg-white py-20 px-6 scroll-mt-24">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        
        {/* Left Text Section */}
        <div className="md:w-1/2 space-y-6">
          <p className="text-sm text-gray-600 font-medium">
            Backed by <span className="bg-orange-100 text-orange-500 px-2 py-1 rounded-md">Y Combinator</span>
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            AI Phone Agents that <span className="text-orange-500">4x Conversion</span>
          </h1>

          <p className="text-gray-600 text-lg">
            Process business loan applications with 4x higher application submission rates.
          </p>

          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg text-base font-medium transition">
            Schedule a Demo →
          </button>

          {/* Stats */}
          <div className="flex gap-8 pt-6">
            <div>
              <p className="text-xl font-bold text-gray-900">8+</p>
              <p className="text-gray-500 text-sm">Hours saved per loan</p>
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900">22x</p>
              <p className="text-gray-500 text-sm">ROI for clients</p>
            </div>
            <div>
              <p className="text-xl font-bold text-orange-500">4x</p>
              <p className="text-gray-500 text-sm">Application submission rate</p>
            </div>
          </div>
        </div>

        {/* Right Chat Preview */}
        <div className="md:w-1/2">
          <ChatPreview />
        </div>
      </div>
    </section>
  );
}
