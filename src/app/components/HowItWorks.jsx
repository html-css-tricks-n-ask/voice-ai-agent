// components/HowItWorks.jsx
export default function HowItWorks() {

  const steps = [
  {
    id: 1,
    title: 'Lead Qualification',
    description:
      'Our AI makes first contact with potential clients using hyper-realistic voice calls.',
    points: [
      'Gather key information about credit scores and business revenue',
      'Pre-qualify leads based on your specific criteria',
      'Natural conversations with sub-1 second response latency',
      'Seamless handoff to human brokers when needed',
    ],
  },
  {
    id: 2,
    title: 'Document Collection',
    description:
      'Automatically guide qualified leads through the document submission process.',
    points: [
      'Collect financial statements, tax returns, and business plans',
      'Analyze documents for key financial information',
      'Follow up with leads to ensure complete documentation',
    ],
  },

   {
    id: 3,
    title: 'Document Collection',
    description:
      'Automatically guide qualified leads through the document submission process.',
    points: [
      'Collect financial statements, tax returns, and business plans',
      'Analyze documents for key financial information',
      'Follow up with leads to ensure complete documentation',
    ],
  },

   {
    id: 4,
    title: 'Document Collection',
    description:
      'Automatically guide qualified leads through the document submission process.',
    points: [
      'Collect financial statements, tax returns, and business plans',
      'Analyze documents for key financial information',
      'Follow up with leads to ensure complete documentation',
    ],
  },
];


  return (
   <section id="how-it-works" className="bg-gray-50 px-4 sm:px-6 md:px-12 py-16 md:py-24">
  <div className="max-w-7xl mx-auto text-center mb-14">
    <p className="text-orange-600 font-semibold mb-2">Conversational AI for Loan Ops</p>
    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
      Your Loan Ops team, in an AI Phone Agent
    </h2>
    <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
      Automate your borrower engagement with AI agents trained on high-performing call scripts.
    </p>
  </div>

  {/* Use Cases Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-6xl mx-auto">
    {/* Card 1 */}
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow hover:shadow-lg transition">
      <div className="text-3xl mb-4">📞</div>
      <h3 className="text-xl font-semibold mb-2 text-gray-900">Qualify borrowers</h3>
      <p className="text-gray-600 text-sm">
        Identify qualified borrowers using high-conversion scripts. Ask for intent, revenue, FICO, and more.
      </p>
    </div>

    {/* Card 2 */}
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow hover:shadow-lg transition">
      <div className="text-3xl mb-4">⏳</div>
      <h3 className="text-xl font-semibold mb-2 text-gray-900">Follow up on docs</h3>
      <p className="text-gray-600 text-sm">
        Improve doc collection rates by automatically calling leads to remind them to submit docs.
      </p>
    </div>

    {/* Card 3 */}
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow hover:shadow-lg transition">
      <div className="text-3xl mb-4">📲</div>
      <h3 className="text-xl font-semibold mb-2 text-gray-900">Convert dropped leads</h3>
      <p className="text-gray-600 text-sm">
        Re-engage borrowers who dropped off by calling them with context-aware conversations.
      </p>
    </div>

    {/* Card 4 */}
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow hover:shadow-lg transition">
      <div className="text-3xl mb-4">📝</div>
      <h3 className="text-xl font-semibold mb-2 text-gray-900">Collect data post-call</h3>
      <p className="text-gray-600 text-sm">
        After a human call, send an AI agent to collect additional docs or clarify any missing info.
      </p>
    </div>
  </div>
</section>

  )
}
