"use client"
import { useState } from 'react'

export default function Community(){
  const [tab, setTab] = useState('faqs')

  const polls = [
    { question: 'Best internship field in 2024?', options: ['Web Dev', 'AI/ML', 'Data Science', 'Cloud'], votes: [145, 234, 189, 98] },
    { question: 'Preferred interview format?', options: ['Virtual', 'In-person', 'Hybrid'], votes: [312, 189, 201] },
  ]

  const resumes = [
    { id: 1, name: 'John Doe', role: 'Full Stack Dev', rating: 4.8 },
    { id: 2, name: 'Jane Smith', role: 'Data Analyst', rating: 4.6 },
    { id: 3, name: 'Mike Johnson', role: 'DevOps Engineer', rating: 4.9 },
    { id: 4, name: 'Sarah Lee', role: 'Product Manager', rating: 4.7 },
    { id: 5, name: 'Alex Chen', role: 'ML Engineer', rating: 4.8 },
    { id: 6, name: 'Emma Wilson', role: 'UX Designer', rating: 4.5 },
  ]

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 py-8'>
      <div className='max-w-6xl mx-auto px-4'>
        {/* Header */}
        <div className='mb-10 animate-fadeInUp'>
          <h1 className='text-4xl font-bold mb-2 text-slate-800'>
            <span className='gradient-text'>Community</span>
          </h1>
          <p className='text-slate-600'>Connect, learn, and grow with fellow students and alumni</p>
        </div>

        {/* Tabs */}
        <div className='flex gap-4 mb-8 flex-wrap'>
          {[
            { id: 'faqs', label: '💬 FAQs & Polls', icon: '📊' },
            { id: 'gallery', label: '📚 Resumes Gallery', icon: '📄' }
          ].map(item => (
            <button 
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform ${
                tab === item.id
                  ? 'btn-primary text-white shadow-lg scale-105'
                  : 'card-gradient text-slate-700 hover:shadow-md'
              }`}
            >
              <span className='mr-2'>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>

        {/* FAQs & Polls Tab */}
        {tab === 'faqs' && (
          <div className='space-y-6 animate-fadeInUp'>
            {/* FAQs Section */}
            <div className='card-gradient rounded-2xl p-8 shadow-lg'>
              <h2 className='text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2'>
                <span>❓</span> Community FAQs
              </h2>
              <div className='space-y-4'>
                {[
                  { q: 'How do I upload my resume?', a: 'Go to the Profile section and use the upload feature to add your resume PDF.' },
                  { q: 'Can I see other students\' resumes?', a: 'Yes, check the Resume Gallery to view and learn from other students\' profiles.' },
                  { q: 'How often are mock interviews updated?', a: 'New interview scenarios are added weekly based on current industry trends.' },
                  { q: 'How do I connect with alumni mentors?', a: 'Visit the Alumni Hub and send connection requests to mentors in your field of interest.' },
                ].map((faq, idx) => (
                  <div key={idx} className='p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border-l-4 border-indigo-500 hover:shadow-md transition-all duration-300'>
                    <p className='font-semibold text-slate-800 mb-2'>Q: {faq.q}</p>
                    <p className='text-slate-600 text-sm'>A: {faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Polls Section */}
            <div className='card-gradient rounded-2xl p-8 shadow-lg'>
              <h2 className='text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2'>
                <span>📊</span> Community Polls
              </h2>
              <div className='space-y-8'>
                {polls.map((poll, idx) => (
                  <div key={idx} className='pb-6 border-b border-indigo-200 last:border-0'>
                    <h3 className='font-bold text-slate-800 mb-4 text-lg'>{poll.question}</h3>
                    <div className='space-y-3'>
                      {poll.options.map((option, optIdx) => {
                        const total = poll.votes.reduce((a, b) => a + b, 0)
                        const percentage = (poll.votes[optIdx] / total) * 100
                        return (
                          <div key={optIdx} className='flex items-center gap-3'>
                            <div className='flex-1'>
                              <div className='flex justify-between mb-1'>
                                <span className='text-sm font-semibold text-slate-700'>{option}</span>
                                <span className='text-sm text-indigo-600 font-bold'>{poll.votes[optIdx]} votes</span>
                              </div>
                              <div className='w-full bg-indigo-100 rounded-full h-2 overflow-hidden'>
                                <div 
                                  className='bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all duration-500'
                                  style={{width: `${percentage}%`}}
                                ></div>
                              </div>
                            </div>
                            <span className='text-xs text-slate-600 font-semibold'>{percentage.toFixed(1)}%</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Resumes Gallery Tab */}
        {tab === 'gallery' && (
          <div className='animate-fadeInUp'>
            <div className='mb-6'>
              <h2 className='text-2xl font-bold text-slate-800 mb-2'>📚 Resumes Gallery</h2>
              <p className='text-slate-600'>Explore and get inspired by other students\' resumes</p>
            </div>
            
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {resumes.map((resume, idx) => (
                <div 
                  key={resume.id}
                  className='card-gradient rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-slideInLeft border border-indigo-100 hover:border-indigo-300'
                  style={{animationDelay: `${idx * 0.05}s`}}
                >
                  <div className='flex items-start justify-between mb-4'>
                    <div>
                      <div className='w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg mb-3'>
                        {resume.name.charAt(0)}
                      </div>
                      <h3 className='font-bold text-slate-800 text-lg'>{resume.name}</h3>
                      <p className='text-sm text-indigo-600 font-semibold'>{resume.role}</p>
                    </div>
                    <div className='text-2xl'>📄</div>
                  </div>

                  <div className='flex items-center gap-1 mb-4'>
                    {[...Array(5)].map((_, i) => (
                      <span 
                        key={i}
                        className={i < Math.round(resume.rating) ? 'text-yellow-400 text-lg' : 'text-gray-300 text-lg'}
                      >
                        ★
                      </span>
                    ))}
                    <span className='text-sm text-slate-600 ml-2'>({resume.rating})</span>
                  </div>

                  <button className='w-full btn-primary py-2 rounded-lg font-semibold text-sm transition-all duration-300'>
                    View Resume
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
