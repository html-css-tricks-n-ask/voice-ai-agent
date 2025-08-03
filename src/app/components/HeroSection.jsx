'use client'
import React from 'react'

export default function HeroSection() {
  return (
<section className="bg-white px-4 md:px-12 py-16 md:py-24">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
    
    {/* Left Content */}
    <div>
      <p className="text-sm font-semibold text-gray-600 mb-3">
        Backed by <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded-md">Y Combinator</span>
      </p>
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-gray-900 mb-4">
        AI Phone Agents that <span className="text-orange-500">4x Conversion</span>
      </h1>
      <p className="text-base sm:text-lg text-gray-600 mb-6">
        Process business loan applications with 4x higher application submission rates.
      </p>
      <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition">
        Schedule a Demo →
      </button>

      {/* Stats */}
      <div className="flex flex-wrap gap-6 mt-10 text-center">
        <div className="flex-1 min-w-[100px]">
          <p className="text-2xl font-bold text-gray-900">8+</p>
          <p className="text-sm text-gray-500">Hours saved per loan</p>
        </div>
        <div className="flex-1 min-w-[100px]">
          <p className="text-2xl font-bold text-gray-900">22x</p>
          <p className="text-sm text-gray-500">ROI for clients</p>
        </div>
        <div className="flex-1 min-w-[100px]">
          <p className="text-2xl font-bold text-gray-900">4x</p>
          <p className="text-sm text-gray-500">Application submission rate</p>
        </div>
      </div>
    </div>

    {/* Right Chat Box */}
    <div className="bg-gray-100 border border-gray-300 rounded-xl p-4 shadow-md max-w-md w-full mx-auto md:mx-0">
      <div className="flex items-center gap-2 mb-3">
        <div className="bg-orange-100 text-orange-600 px-2 py-1 rounded-md text-xs font-bold">📞</div>
        <p className="font-semibold text-sm">Qualify.bot AI Assistant</p>
      </div>
      <div className="space-y-2 text-sm text-gray-800">
        <p><strong>Calling:</strong> (555) 123-4567</p>
        <p className="bg-gray-200 p-2 rounded-md">Hi there! I'm calling on behalf of Summit Commercial Funding. I'd like to ask you a few questions about your loan requirements. Is now a good time?</p>
        <p className="bg-orange-100 p-2 rounded-md self-end">Yes, I have time. I'm looking for a loan for my business expansion.</p>
        <p className="bg-gray-200 p-2 rounded-md">Great! Could you share your approximate business revenue for the past year?</p>
        <p className="bg-orange-100 p-2 rounded-md self-end">We did about $2.5 million last year.</p>
        <p className="text-xs text-green-500 mt-2">✅ Ready for follow-up</p>
      </div>
    </div>
  </div>
</section>

  )
}
