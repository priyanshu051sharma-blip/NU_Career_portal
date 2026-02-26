"use client"
import { useState } from 'react'
import DashboardCard from '../../components/DashboardCard'
import ChatBox from '@/components/ChatBox'

export default function Dashboard(){
  const [openChat, setOpenChat] = useState(false)
  
  return (
    <div className='min-h-screen bg-gradient-to-br from-white via-[#fff7f7] to-[#fff5f5] py-8'>
      <div className='max-w-7xl mx-auto px-4'>
        {/* Header */}
        <div className='mb-12 animate-fadeInUp'>
          <h1 className='text-4xl font-bold mb-2 text-slate-800'>
            <span className='gradient-text'>Your Dashboard</span>
          </h1>
          <p className='text-slate-600'>Welcome back! Here's what you can do today.</p>
        </div>

        {/* Stats Cards */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mb-8'>
          {[
            { icon: '📚', label: 'Courses', value: '12' },
            { icon: '🎯', label: 'Interviews', value: '8' },
            { icon: '👥', label: 'Connections', value: '45' },
            { icon: '📊', label: 'Skills', value: '28' },
          ].map((stat, idx) => (
            <div key={idx} className='card-gradient rounded-xl p-6 text-center animate-fadeInUp' style={{animationDelay: `${idx * 0.1}s`}}>
              <div className='text-3xl mb-2'>{stat.icon}</div>
              <p className='text-slate-600 text-sm'>{stat.label}</p>
              <p className='text-2xl font-bold text-red-600'>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Main Cards */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
          <DashboardCard 
            href='/profile' 
            title='Profile & Resume'
            icon='📄'
          >
            Manage your profile, upload resumes and showcase your achievements
          </DashboardCard>
          <DashboardCard 
            href='/community' 
            title='Community'
            icon='💬'
          >
            Connect with peers, join forums, participate in polls and discussions
          </DashboardCard>
          <DashboardCard 
            href='/interview' 
            title='Mock Interviews'
            icon='🎙️'
          >
            Practice interviews with AI, get instant feedback and improve your skills
          </DashboardCard>
        </div>

        {/* Chat Widget */}
        <button 
          onClick={() => setOpenChat(v => !v)}
          className='fixed bottom-6 right-6 w-16 h-16 rounded-full btn-primary shadow-2xl flex items-center justify-center text-2xl hover:scale-110 transition-transform duration-300 animate-bounce-subtle'
        >
          💬
        </button>

        {openChat && (
          <div className='fixed bottom-24 right-6 w-full max-w-md animate-slideInRight'>
            <ChatBox />
          </div>
        )}
      </div>
    </div>
  )
}

