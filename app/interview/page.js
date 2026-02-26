"use client"
import Link from 'next/link'
import { useState } from 'react'
import ChatBox from '@/components/ChatBox'

export default function Interview() {
  const [openChat, setOpenChat] = useState(false)

  const interviewTypes = [
    {
      title: 'Mock AI Interview',
      description: 'Practice with AI personas in chat or Q&A mode',
      icon: '',
      href: '/mock-interview',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Technical Round',
      description: 'Solve assignments and coding challenges in a party setup',
      icon: '💻',
      href: '/technical-round',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'HR Round',
      description: 'Behavioral questions and soft skills assessment',
      icon: '',
      href: '#',
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Schedule Interview',
      description: 'Book a real interview with alumni mentors',
      icon: '',
      href: '#',
      color: 'from-orange-500 to-red-500'
    }
  ]

  const upcomingInterviews = [
    { company: 'Tech Startup ABC', date: 'Nov 20, 2024', time: '10:00 AM', interviewer: 'John Smith' },
    { company: 'Fortune 500 Corp', date: 'Nov 25, 2024', time: '2:00 PM', interviewer: 'Jane Doe' }
  ]

  return (
    <div className='min-h-screen bg-gradient-to-br from-white via-[#fff7f7] to-[#fff5f5] py-8'>
      <div className='max-w-6xl mx-auto px-4'>
        {/* Header */}
        <div className='mb-12 animate-fadeInUp'>
          <h1 className='text-4xl font-bold mb-2 text-slate-800'>
            <span className='gradient-text'>Interview Preparation</span>
          </h1>
          <p className='text-slate-600'>Master interviews with AI practice and real mentoring sessions</p>
        </div>

        {/* Interview Types */}
        <h2 className='text-2xl font-bold text-slate-800 mb-6'> Practice Options</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-12'>
          {interviewTypes.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className='group card-gradient rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-red-100 hover:border-red-300 animate-slideInLeft'
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>
              <h3 className='text-xl font-bold text-slate-800 mb-2 group-hover:text-red-600 transition-colors'>{item.title}</h3>
              <p className='text-slate-600 mb-4'>{item.description}</p>
              <div className='flex items-center gap-2 text-red-600 font-semibold group-hover:gap-3 transition-all'>
                <span>Start Now</span>
                <span className='group-hover:translate-x-1 transition-transform'></span>
              </div>
            </Link>
          ))}
        </div>

        {/* Upcoming Interviews */}
        <div className='card-gradient rounded-2xl p-8 shadow-lg animate-slideInRight'>
          <h2 className='text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2'>
            <span></span> Your Upcoming Interviews
          </h2>

          {upcomingInterviews.length > 0 ? (
            <div className='space-y-4'>
              {upcomingInterviews.map((interview, idx) => (
                <div key={idx} className='p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border-l-4 border-indigo-500 hover:shadow-md transition-all duration-300'>
                  <div className='flex items-start justify-between mb-3'>
                    <div>
                      <h3 className='font-bold text-slate-800 text-lg'>{interview.company}</h3>
                      <p className='text-sm text-slate-600 mt-1'>Interviewer: <span className='font-semibold'>{interview.interviewer}</span></p>
                    </div>
                    <span className='px-3 py-1 bg-red-600 text-white rounded-full text-xs font-bold animate-bounce-subtle'>Scheduled</span>
                  </div>
                  <div className='flex items-center gap-6 text-sm text-slate-700'>
                    <div className='flex items-center gap-2'>
                      <span></span>
                      <span>{interview.date}</span>
                    </div>
                    <div className='flex items-center gap-2'>
                      <span></span>
                      <span>{interview.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className='text-center py-12'>
              <div className='text-5xl mb-3'></div>
              <p className='text-slate-600'>No upcoming interviews scheduled</p>
              <button className='mt-4 btn-primary px-6 py-2 rounded-lg font-semibold'>
                Schedule Now
              </button>
            </div>
          )}
        </div>

        {/* Tips Section */}
        <div className='mt-12 grid grid-cols-1 md:grid-cols-3 gap-6'>
          {[
            { title: 'Before Interview', tips: ['Research company', 'Prepare answers', 'Test equipment'], icon: '' },
            { title: 'During Interview', tips: ['Eye contact', 'Clear speech', 'Listen carefully'], icon: '' },
            { title: 'After Interview', tips: ['Send thank you', 'Follow up', 'Learn from feedback'], icon: '' }
          ].map((section, idx) => (
            <div
              key={idx}
              className='card-gradient rounded-2xl p-6 border border-indigo-100 hover:border-indigo-300 hover:shadow-lg transition-all duration-300 animate-fadeInUp'
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className='text-3xl mb-3'>{section.icon}</div>
              <h3 className='font-bold text-slate-800 mb-4'>{section.title}</h3>
              <ul className='space-y-2'>
                {section.tips.map((tip, tIdx) => (
                  <li key={tIdx} className='flex items-center gap-2 text-sm text-slate-700'>
                    <span className='w-2 h-2 bg-red-500 rounded-full animate-bounce'></span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Chat widget for quick interviewer Q&A */}
        <button onClick={() => setOpenChat(v => !v)} className='fixed bottom-6 right-6 w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 z-50'>
          
        </button>
        {openChat && (
          <div className='fixed bottom-20 right-6 w-full max-w-md animate-slideInRight z-50'>
            <ChatBox />
          </div>
        )}
      </div>
    </div>
  )
}
