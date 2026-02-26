 'use client'
import Link from 'next/link'
import { useState } from 'react'
import { DocumentTextIcon, MicrophoneIcon, UsersIcon, ChartBarIcon, ChatBubbleLeftRightIcon, UserIcon, StarIcon, AcademicCapIcon } from '@heroicons/react/24/outline'

export default function Home(){
  const [showModal, setShowModal] = useState(false)
  const [modalType, setModalType] = useState(null)

  const openModal = (type) => {
    setModalType(type)
    setShowModal(true)
  }

  const roadmapSteps = [
    { step: 'Resume Building', desc: 'Get AI feedback on your resume' },
    { step: 'Skill Building', desc: 'Learn in-demand skills' },
    { step: 'Mock Interviews', desc: 'Practice with real scenarios' },
    { step: 'Networking', desc: 'Connect with alumni mentors' },
    { step: 'Applications & Offers', desc: 'Land your dream role' }
  ]

  const features = [
    {
      icon: DocumentTextIcon,
      title: 'Resume Upload',
      description: 'AI-powered feedback & optimization',
      link: '/upload-resume',
      type: 'resume'
    },
    {
      icon: MicrophoneIcon,
      title: 'Mock Interviews',
      description: 'Practice with AI & real feedback',
      link: '/mock-interview',
      type: 'interview'
    },
    {
      icon: UsersIcon,
      title: 'Alumni Network',
      description: 'Connect with 50+ mentors',
      link: '/alumni-dashboard',
      type: 'alumni'
    }
  ]

  const stats = [
    { num: '1,200+', label: 'Students Helped', icon: AcademicCapIcon },
    { num: '95%', label: 'Success Rate', icon: StarIcon },
    { num: '50+', label: 'Mentors', icon: UsersIcon }
  ]

  const quickLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: ChartBarIcon },
    { href: '/interview', label: 'Interviews', icon: ChatBubbleLeftRightIcon },
    { href: '/community', label: 'Community', icon: UsersIcon },
    { href: '/profile', label: 'Profile', icon: UserIcon }
  ]

  return (
    <div className='min-h-screen bg-gradient-to-br from-white via-[#fff7f7] to-[#fff5f5] relative overflow-hidden'>
      {/* decorative animated background blobs */}
      <div className='bg-blob bg-blob-1' aria-hidden='true'></div>
      <div className='bg-blob bg-blob-2' aria-hidden='true'></div>
      <div className='bg-blob bg-blob-3' aria-hidden='true'></div>

      {/* decorative background images (SVG) */}
      <div className='bg-image bg-image-book' aria-hidden='true'>
        {/* Book SVG - decorative */}
        <svg viewBox='0 0 64 48' xmlns='http://www.w3.org/2000/svg' role='img' aria-hidden='true'>
          <g fill='none' fillRule='evenodd'>
            <rect x='1' y='6' width='46' height='34' rx='2' fill='#fff' stroke='rgba(239,68,68,0.15)' />
            <path d='M2 10c8-3 16-3 24 0v28c-8-3-16-3-24 0V10z' fill='rgba(248,113,113,0.06)' />
            <path d='M23 10c8-3 16-3 24 0v28c-8-3-16-3-24 0V10z' fill='rgba(251,113,133,0.04)' transform='translate(6,0)'/>
            <rect x='4' y='12' width='28' height='2' rx='1' fill='rgba(239,68,68,0.06)' />
          </g>
        </svg>
      </div>

      <div className='bg-image bg-image-pc' aria-hidden='true'>
        {/* Laptop / PC SVG - decorative */}
        <svg viewBox='0 0 64 48' xmlns='http://www.w3.org/2000/svg' role='img' aria-hidden='true'>
          <g fill='none' fillRule='evenodd'>
            <rect x='2' y='4' width='60' height='34' rx='3' fill='#fff' stroke='rgba(239,68,68,0.12)' />
            <rect x='8' y='10' width='48' height='20' rx='2' fill='rgba(248,113,113,0.04)' />
            <rect x='20' y='36' width='24' height='4' rx='1' fill='rgba(239,68,68,0.08)' />
          </g>
        </svg>
      </div>

      <div className='content-with-blobs'>
        <div className='px-4 py-12 text-center animate-fadeInUp'>
        <h1 className='text-5xl md:text-6xl font-bold text-slate-800 mb-4'>
          <span className='gradient-text'>NUCareer Portal</span>
        </h1>
        <p className='text-xl text-red-400 mb-2'>Your Complete Career Companion</p>
        <p className='text-red-300 max-w-2xl mx-auto'>Internships, Mock Interviews, Alumni Mentorship</p>
        
        <div className='mt-8 flex gap-4 justify-center flex-wrap animate-slideInUp'>
          <button onClick={() => openModal('premium')} className='px-8 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-all hover:shadow-lg'>
             Get Started Free
          </button>
          <button onClick={() => openModal('features')} className='px-8 py-3 border-2 border-red-600 text-red-600 rounded-lg font-semibold hover:bg-red-50 transition-all'>
             Explore Features
          </button>
        </div>
      </div>

      <div className='max-w-5xl mx-auto px-4 py-8 animate-fadeInUp'>
        <div className='card-gradient rounded-2xl p-8 border border-red-100'>
          <h2 className='text-3xl font-bold mb-4 gradient-text'>About Us</h2>
          <div className='grid md:grid-cols-2 gap-6'>
            <div className='animate-slideInLeft'>
              <h3 className='font-semibold text-slate-800'> Who we are</h3>
              <p className='text-slate-600 mt-2'>We are NUCareer helping students prepare for internships with AI tools and mentorship.</p>
              <h3 className='font-semibold text-slate-800 mt-4'> What we do</h3>
              <p className='text-slate-600 mt-2'>Resume feedback, mock interviews, alumni mentoring, and career resources.</p>
            </div>

            <div className='animate-slideInRight'>
              <div className='p-6 bg-gradient-to-br from-red-50 to-red-100 rounded-lg border border-red-200'>
                <p className='text-sm font-semibold'> Students Benefited</p>
                <p className='text-4xl font-bold text-red-600 mt-3'>1,200+</p>
                <p className='text-xs text-slate-600 mt-2'>Real users who improved placements</p>
              </div>

              <div className='mt-6'>
                <h4 className='font-semibold text-slate-800'> Roadmap of Success</h4>
                <div className='mt-4 space-y-3'>
                  {roadmapSteps.map((item, idx) => (
                    <div key={idx} className='flex items-start gap-3 p-2 bg-white rounded border border-red-50 animate-fadeInUp' style={{animationDelay: String(idx * 0.1) + 's'}}>
                      <div className='w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0'>{idx + 1}</div>
                      <div>
                        <p className='font-semibold text-slate-800 text-sm'>{item.step}</p>
                        <p className='text-xs text-slate-600'>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='max-w-6xl mx-auto px-4 py-12'>
        <h2 className='text-3xl font-bold text-slate-800 mb-8 text-center animate-fadeInUp'>Core Features</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div key={idx} className='card-gradient rounded-2xl p-8 hover:shadow-2xl transition-all transform hover:-translate-y-3 animate-slideInLeft border border-red-100 cursor-pointer' style={{animationDelay: String(idx * 0.1) + 's'}} onClick={() => openModal(feature.type)}>
                <div className='mb-4'>
                  <Icon className='w-10 h-10 text-red-600' aria-hidden='true'/>
                </div>
                <h3 className='font-bold text-xl text-slate-800 mb-2'>{feature.title}</h3>
                <p className='text-slate-600 text-sm mb-4'>{feature.description}</p>
                <Link href={feature.link} className='inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700'>
                  Get Started
                </Link>
              </div>
            )
          })}
        </div>
      </div>

      {/* Theory Guidance: Resume & Interview tips */}
      <div className='max-w-6xl mx-auto px-4 py-12'>
        <h2 className='text-3xl font-bold text-slate-800 mb-6 text-center animate-fadeInUp'>Theory Guidance</h2>
        <div className='grid md:grid-cols-2 gap-6'>
          <div className='card-gradient p-6 rounded-2xl border border-red-100 animate-slideInLeft'>
            <h3 className='text-xl font-semibold text-slate-800 mb-2'>Resume: What matters</h3>
            <ul className='list-disc pl-5 text-slate-600 space-y-2'>
              <li><strong>Clarity & Brevity:</strong> Keep bullets concise; highlight impact with metrics (e.g., reduced load time by 40%).</li>
              <li><strong>Relevant Skills:</strong> Tailor skills to the role; put the most relevant ones first.</li>
              <li><strong>ATS-Friendly:</strong> Use plain headings, avoid images in core content, include keywords from the job description.</li>
              <li><strong>Structure:</strong> Contact → Summary → Skills → Experience → Education → Projects.</li>
            </ul>
            <p className='text-sm text-slate-500 mt-4'>Want automated help? Use <Link href='/upload-resume' className='text-red-600 font-semibold'>Resume Upload</Link> for instant AI feedback.</p>
          </div>

          <div className='card-gradient p-6 rounded-2xl border border-red-100 animate-slideInRight'>
            <h3 className='text-xl font-semibold text-slate-800 mb-2'>Interview: How to prepare</h3>
            <ul className='list-disc pl-5 text-slate-600 space-y-2'>
              <li><strong>Practice Problem Solving:</strong> Use mock problems and explain your approach out loud.</li>
              <li><strong>STAR Method:</strong> For behavioral questions, describe Situation, Task, Action, Result.</li>
              <li><strong>Communication:</strong> Speak clearly, summarize the plan before coding, and ask clarifying questions.</li>
              <li><strong>Time Management:</strong> Break problems into steps and deliver a working solution quickly, then optimize.</li>
            </ul>
            <p className='text-sm text-slate-500 mt-4'>Practice with our <Link href='/mock-interview' className='text-red-600 font-semibold'>Mock Interviews</Link> and track progress.</p>
          </div>
        </div>
      </div>

      <div className='max-w-5xl mx-auto px-4 py-12'>
        <div className='grid grid-cols-3 gap-4 md:gap-8'>
          {stats.map((stat, idx) => {
            const StatIcon = stat.icon
            return (
              <div key={idx} className='text-center p-6 rounded-xl bg-gradient-to-br from-red-50 to-red-100 border border-red-200 animate-slideInUp' style={{animationDelay: String(idx * 0.15) + 's'}}>
                <StatIcon className='w-8 h-8 mx-auto text-red-600 mb-2' aria-hidden='true'/>
                <p className='text-2xl font-bold text-red-600'>{stat.num}</p>
                <p className='text-sm text-slate-600 mt-1'>{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div className='max-w-6xl mx-auto px-4 py-12'>
        <div className='card-gradient rounded-2xl p-8 border border-red-100'>
          <h2 className='text-2xl font-bold text-slate-800 mb-6'> Quick Access</h2>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
            {quickLinks.map((item, idx) => {
              const QIcon = item.icon
              return (
                <Link key={idx} href={item.href} className='p-4 bg-white rounded-xl hover:bg-red-50 transition-all text-center font-semibold text-slate-700 border border-red-100 hover:border-red-300 hover:shadow-lg animate-fadeInUp' style={{animationDelay: String(idx * 0.08) + 's'}}>
                  <QIcon className='w-7 h-7 mx-auto mb-2 text-red-600' aria-hidden='true'/>
                  <p className='text-sm'>{item.label}</p>
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      {showModal && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn'>
          <div className='bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl animate-slideInUp max-h-[80vh] overflow-y-auto'>
            <button onClick={() => setShowModal(false)} className='float-right text-2xl text-slate-400 hover:text-slate-600'></button>
            
            {modalType === 'premium' && (
              <div>
                <h2 className='text-3xl font-bold text-slate-800 mb-4'>Start Your Journey</h2>
                <p className='text-slate-600 mb-6'>Join 1,200+ students transforming their careers with NUCareer.</p>
                <div className='space-y-3 mb-6'>
                  <div className='flex items-start gap-3'><span className='text-2xl'></span>
                    <div><p className='font-semibold text-slate-800'>Free Resume Analysis</p><p className='text-sm text-slate-600'>AI-powered feedback</p></div>
                  </div>
                  <div className='flex items-start gap-3'><span className='text-2xl'></span>
                    <div><p className='font-semibold text-slate-800'>Unlimited Mock Interviews</p><p className='text-sm text-slate-600'>Practice anytime</p></div>
                  </div>
                  <div className='flex items-start gap-3'><span className='text-2xl'></span>
                    <div><p className='font-semibold text-slate-800'>Mentor Access</p><p className='text-sm text-slate-600'>50+ alumni mentors</p></div>
                  </div>
                </div>
                <Link href='/register' className='block w-full text-center px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 mb-3'>Create Free Account</Link>
                <button onClick={() => setShowModal(false)} className='w-full px-6 py-3 border-2 border-slate-300 text-slate-800 rounded-lg font-semibold hover:bg-slate-50'>Later</button>
              </div>
            )}

            {modalType === 'features' && (
              <div>
                <h2 className='text-3xl font-bold text-slate-800 mb-6'>Explore Features</h2>
                <div className='space-y-4'>
                  <div><h3 className='text-2xl font-bold'> Resume Upload</h3><p className='text-slate-600 mt-2'>AI feedback, ATS optimization, professional templates</p></div>
                  <div><h3 className='text-2xl font-bold'> Mock Interviews</h3><p className='text-slate-600 mt-2'>Multiple types, AI personas, real-time feedback</p></div>
                  <div><h3 className='text-2xl font-bold'> Alumni Mentorship</h3><p className='text-slate-600 mt-2'>50+ verified mentors, flexible scheduling, community events</p></div>
                </div>
              </div>
            )}

            {modalType === 'resume' && (
              <div>
                <h2 className='text-3xl font-bold text-slate-800 mb-4'> Resume Upload</h2>
                <div className='space-y-2 text-slate-700'><p><strong>AI Feedback:</strong> Get insights on formatting and content</p><p><strong>ATS Optimization:</strong> Improve chances with applicant tracking systems</p><p><strong>Templates:</strong> Professional templates for different roles</p></div>
              </div>
            )}

            {modalType === 'interview' && (
              <div>
                <h2 className='text-3xl font-bold text-slate-800 mb-4'> Mock Interviews</h2>
                <div className='space-y-2 text-slate-700'><p><strong>Multiple Types:</strong> HR, Technical, Case Studies</p><p><strong>AI Personas:</strong> Different interviewer styles</p><p><strong>Real Feedback:</strong> Instant analysis of performance</p></div>
              </div>
            )}

            {modalType === 'alumni' && (
              <div>
                <h2 className='text-3xl font-bold text-slate-800 mb-4'> Alumni Network</h2>
                <div className='space-y-2 text-slate-700'><p><strong>Verified Mentors:</strong> 50+ professionals from top companies</p><p><strong>Flexible Sessions:</strong> Book at your convenience</p><p><strong>Industry Insights:</strong> Learn from experienced mentors</p></div>
              </div>
            )}
          </div>
        </div>
      )}

      <Link href='/dashboard' className='fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-red-600 to-red-700 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-40'>
        <span className='text-lg'></span>
      </Link>

      <div className='text-center py-8 text-red-300 text-sm border-t border-red-100'>
        <p>Built for your career success | NUCareer © 2024</p>
      </div>
      </div>{/* end content-with-blobs */}
    </div>
  )
}
