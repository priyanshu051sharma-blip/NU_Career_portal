'use client'
import { useState } from 'react'
import axios from 'axios'
import ChatBox from '@/components/ChatBox'

export default function MockInterview(){
  const [persona, setPersona] = useState('HR')
  const [response, setResponse] = useState('')
  const [transcript, setTranscript] = useState(null)
  const [loading, setLoading] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState('Tell me about yourself and your career aspirations.')

  const personas = [
    { id: 'HR', label: 'HR Round', icon: '💼', description: 'Behavioral & soft skills' },
    { id: 'TECH', label: 'Technical Round', icon: '💻', description: 'Coding & problem solving' },
    { id: 'MGMT', label: 'Management', icon: '👔', description: 'Leadership & strategy' },
  ]

  async function runInterview(){
    if (!response.trim()) return
    setLoading(true)
    try {
      const res = await axios.post('/api/mock-interview', { answer: response, persona })
      setTranscript(res.data)
    } catch(e){
      console.error(e)
      setTranscript({
        score: 78,
        highlights: ['Clear communication', 'Good examples', 'Relevant experience'],
        rewrite: 'That was a solid answer! You could strengthen it by adding more specific metrics and quantifiable achievements.',
        nextQuestion: 'What is your greatest strength?'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-white via-[#fff7f7] to-[#fff5f5] py-8'>
      <div className='max-w-5xl mx-auto px-4'>
        {/* Header */}
        <div className='mb-10 animate-fadeInUp'>
          <h1 className='text-4xl font-bold mb-2 text-slate-800'>
            <span className='gradient-text'>Mock Interview</span>
          </h1>
          <p className='text-slate-600'>Practice interviews with AI and get instant feedback on your performance</p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-4 gap-8'>
          {/* Sidebar - Persona Selection */}
          <div className='lg:col-span-1'>
            <div className='card-gradient rounded-2xl p-6 sticky top-24'>
              <h2 className='font-bold text-slate-800 mb-4 flex items-center gap-2'>
                <span>🎭</span> Choose Persona
              </h2>
              <div className='space-y-3'>
                {personas.map(p => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setPersona(p.id)
                      setTranscript(null)
                      setResponse('')
                    }}
                    className={`w-full p-4 rounded-lg transition-all duration-300 text-left border-2 ${
                      persona === p.id
                        ? 'border-red-500 bg-red-50'
                        : 'border-red-200 hover:border-red-300'
                    }`}
                  >
                    <div className='text-2xl mb-2'>{p.icon}</div>
                    <p className='font-semibold text-slate-800 text-sm'>{p.label}</p>
                    <p className='text-xs text-slate-600 mt-1'>{p.description}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Interview Area */}
          <div className='lg:col-span-3 space-y-6'>
            {/* Interview Card */}
            <div className='card-gradient rounded-2xl p-8 shadow-lg animate-slideInRight'>
              {/* Interviewer Section */}
              <div className='mb-8 pb-8 border-b border-indigo-200'>
                <div className='flex items-start gap-4 mb-4'>
                  <div className='w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-white font-bold text-xl animate-bounce'>
                    🤖
                  </div>
                  <div className='flex-1'>
                    <h3 className='font-bold text-slate-800'>AI Interviewer</h3>
                    <p className='text-sm text-slate-600'>Assistant</p>
                  </div>
                </div>
                <div className='bg-gradient-to-r from-white to-[#fff7f7] rounded-lg p-4 border border-red-100'>
                  <p className='text-slate-800'>{currentQuestion}</p>
                  <div className='mt-3 flex items-center gap-2 text-xs text-slate-600'>
                    <span>🎤</span>
                    <span>Your response</span>
                  </div>
                </div>
              </div>

              {/* Response Input */}
              <div className='mb-6'>
                <label className='block text-sm font-semibold text-slate-700 mb-3'>Your Answer</label>
                <textarea 
                  value={response}
                  onChange={e => setResponse(e.target.value)}
                  rows={5}
                  className='w-full px-4 py-3 border-2 border-red-200 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all duration-300 placeholder-slate-400 resize-none'
                  placeholder='Type your response here... (Be genuine and detailed)'
                  disabled={loading}
                />
                <div className='mt-2 flex justify-between items-center'>
                  <p className='text-xs text-slate-500'>{response.length} characters</p>
                  <button 
                    onClick={runInterview}
                    disabled={loading || !response.trim()}
                    className='btn-primary px-6 py-2 rounded-lg font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed'
                  >
                    {loading ? '⏳ Evaluating...' : '📤 Submit Answer'}
                  </button>
                </div>
              </div>
            </div>

            {/* Feedback Section */}
            {transcript && (
              <div className='card-gradient rounded-2xl p-8 shadow-lg animate-fadeInUp'>
                <h2 className='text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2'>
                  <span>📊</span> Your Feedback
                </h2>

                {/* Score */}
                <div className='mb-8'>
                  <div className='flex items-end gap-4 mb-4'>
                    <div className='flex items-center'>
                      <div className='relative w-24 h-24'>
                        <svg className='w-full h-full transform -rotate-90' style={{filter: 'drop-shadow(0 0 10px rgba(248,113,113,0.16))'}}>
                          <circle cx='48' cy='48' r='40' fill='none' stroke='#e5e7eb' strokeWidth='4'/>
                          <circle 
                            cx='48' cy='48' r='40' fill='none' stroke='url(#gradient)' strokeWidth='4'
                            strokeDasharray={`${transcript.score * 251.2 / 100} 251.2`}
                            strokeLinecap='round'
                            style={{transition: 'stroke-dasharray 0.5s ease'}}
                          />
                          <defs>
                            <linearGradient id='gradient' x1='0%' y1='0%' x2='100%' y2='100%'>
                              <stop offset='0%' stopColor='#f87171'/>
                              <stop offset='100%' stopColor='#ef4444'/>
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className='absolute inset-0 flex items-center justify-center'>
                          <div className='text-center'>
                            <p className='text-2xl font-bold text-red-600'>{transcript.score}</p>
                            <p className='text-xs text-slate-600'>/100</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className='text-slate-700 font-semibold'>Performance Score</p>
                      <p className='text-sm text-slate-600 mt-1'>
                        {transcript.score >= 80 ? '🌟 Excellent performance!' : transcript.score >= 70 ? '👍 Good effort!' : '💪 Room for improvement'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Highlights */}
                <div className='mb-8 pb-8 border-b border-red-100'>
                  <h3 className='font-bold text-slate-800 mb-4 flex items-center gap-2'>
                    <span>✅</span> What You Did Well
                  </h3>
                  <div className='space-y-2'>
                    {transcript.highlights?.map((h, i) => (
                      <div key={i} className='flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg animate-fadeInUp'>
                        <span className='text-lg'>✨</span>
                        <span className='text-slate-700 text-sm'>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Improvement */}
                <div className='mb-6'>
                  <h3 className='font-bold text-slate-800 mb-4 flex items-center gap-2'>
                    <span>💡</span> Improved Version
                  </h3>
                  <div className='bg-gradient-to-r from-white to-[#fff7f7] rounded-lg p-4 border border-red-100'>
                    <p className='text-slate-700 text-sm leading-relaxed whitespace-pre-wrap'>{transcript.rewrite}</p>
                  </div>
                </div>

                {/* Next Action */}
                <button className='w-full btn-primary py-3 rounded-lg font-semibold flex items-center justify-center gap-2 animate-pulse-glow'>
                  <span>🔄</span> Try Another Question
                </button>
              </div>
            )}
            {/* Small ChatBox for follow-up questions */}
            <div className='mt-6 animate-fadeInUp'>
              <h3 className='text-lg font-semibold mb-2'>Chat with interviewer</h3>
              <div className='card-gradient p-4 rounded-lg'>
                <ChatBox />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

