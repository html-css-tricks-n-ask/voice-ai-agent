
export default function Testomonials() {
  return (
<section id="testomonials" className="bg-[#FFF9F6] py-20 px-4 sm:px-6">
  <div className="max-w-6xl mx-auto text-center">
    <p className="text-orange-500 font-semibold mb-2 sm:mb-3">Success Stories</p>
    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">Success Stories</h2>
    <p className="text-gray-500 mb-10 sm:mb-12">
      See how commercial loan brokers are transforming their businesses
    </p>

    <div className="flex flex-col md:flex-row bg-white shadow-xl rounded-2xl overflow-hidden max-w-4xl mx-auto text-left">
      {/* Left Card */}
      <div className="bg-gradient-to-br from-orange-500 to-orange-400 p-6 sm:p-8 text-white w-full md:w-1/3 flex flex-col justify-center">
        <div className="w-12 h-12 bg-white text-orange-500 font-bold flex items-center justify-center rounded-full mb-4">
          CC
        </div>
        <h3 className="text-lg sm:text-xl font-semibold">Connor Coyle</h3>
        <p className="text-sm mt-1">AI Specialist</p>
        <p className="text-sm">High Rise Capital</p>
      </div>

      {/* Right Content */}
      <div className="p-6 sm:p-8 bg-[#FFF4EC] w-full md:w-2/3">
        <p className="text-gray-700 italic mb-6 text-sm sm:text-base leading-relaxed">
          <span className="text-2xl text-orange-400">“</span>
          Qualify.bot transformed our entire lead qualification process. We used to spend days making initial calls, but now the AI handles everything. The results have been incredible — we've seen a significant improvement in our workflow efficiency and lead quality.
        </p>

        <p className="text-xs sm:text-sm text-gray-500 font-semibold mb-3">KEY RESULTS</p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-4">
          <div className="bg-white border border-orange-100 px-4 py-3 rounded-lg text-sm text-gray-700">
            ✅ 80% reduction in manual work
          </div>
          <div className="bg-white border border-orange-100 px-4 py-3 rounded-lg text-sm text-gray-700">
            ✅ 3x increase in qualified leads
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


  );
}
