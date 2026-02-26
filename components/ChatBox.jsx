'use client'
import { useState } from 'react'
import axios from 'axios'

const FAQS = [
  {
    question: 'How do I upload my resume?',
    answer: 'Go to the Resume Upload section in your dashboard. Click "Upload Resume", select your PDF file, and submit.'
  },
  {
    question: 'How can I practice mock interviews?',
    answer: 'Visit the Mock Interview section and select from various interview personas. You can record your responses and get AI feedback.'
  },
  {
    question: 'How do I connect with alumni?',
    answer: 'Navigate to the Alumni Hub where you can view mentorship opportunities, join discussions, and connect with experienced professionals.'
  },
  {
    question: 'What internship opportunities are available?',
    answer: 'Check the Dashboard for curated internship listings based on your profile and preferences.'
  },
  {
    question: 'How does the feedback system work?',
    answer: 'After each mock interview, our AI provides detailed feedback on communication, technical skills, and overall performance.'
  },
]

export default function ChatBox(){
  const [messages, setMessages] = useState([{ from: 'bot', text: '👋 Hi there! I\'m your career assistant. Ask me anything about internships, interviews, or our platform!' }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showFAQ, setShowFAQ] = useState(true)
  const [expandedFAQ, setExpandedFAQ] = useState(null)

  async function send(){
    if(!input.trim()) return
    const userMsg = { from: 'user', text: input }
    setMessages(m => [...m, userMsg])
    setInput('')
    setLoading(true)
    setShowFAQ(false)
    try {
      const res = await axios.post('/api/alumni-chat', { q: input })
      setMessages(m => [...m, { from: 'bot', text: res.data.answer || 'I\'m still learning! Try asking about internships, interviews, or the platform.' }])
    } catch(e){
      console.error(e)
      setMessages(m => [...m, { from: 'bot', text: 'I\'m experiencing connection issues. Please try again in a moment.' }])
    } finally { 
      setLoading(false) 
    }
  }

  const handleFAQClick = (answer) => {
    const botMsg = { from: 'bot', text: answer }
    setMessages(m => [...m, botMsg])
    setShowFAQ(false)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <div className='w-full max-w-2xl mx-auto animate-fadeInUp'>
      <div className='card-gradient rounded-2xl shadow-2xl overflow-hidden'>
        {/* Header */}
        <div className='bg-gradient-to-r from-red-600 to-[#ef4444] p-6 text-white'>
          <h2 className='text-2xl font-bold flex items-center gap-2'>
            <span className='text-2xl'>🤖</span>
            NUCareer AI Assistant
          </h2>
          <p className='text-red-100 text-sm mt-1'>Your personal career guide</p>
        </div>

        {/* Chat Area */}
        <div className='h-96 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-slate-50 to-white'>
          {messages.length === 0 ? (
            <div className='flex items-center justify-center h-full text-gray-400'>
              <p>No messages yet. Start chatting!</p>
            </div>
          ) : (
            messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'} animate-fadeInUp`}>
                <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                  m.from === 'user' 
                    ? 'bg-gradient-to-r from-red-500 to-red-600 text-white rounded-br-none shadow-md' 
                    : 'bg-white border-2 border-red-100 text-slate-700 rounded-bl-none shadow-md'
                }`}>
                  <p className='text-sm break-words'>{m.text}</p>
                </div>
              </div>
            ))
          )}
          {loading && (
            <div className='flex justify-start'>
              <div className='bg-white border-2 border-red-100 px-4 py-3 rounded-2xl rounded-bl-none shadow-md'>
                <div className='flex gap-2'>
                  <div className='w-2 h-2 bg-red-500 rounded-full animate-bounce'></div>
                  <div className='w-2 h-2 bg-red-500 rounded-full animate-bounce' style={{animationDelay: '0.1s'}}></div>
                  <div className='w-2 h-2 bg-red-500 rounded-full animate-bounce' style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* FAQ Section */}
        {showFAQ && messages.length === 1 && (
          <div className='px-6 py-4 bg-gradient-to-r from-white to-[#fff7f7] border-t border-red-100'>
            <h3 className='text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2'>
              <span>❓</span> Frequently Asked Questions
            </h3>
            <div className='space-y-2'>
              {FAQS.map((faq, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setExpandedFAQ(expandedFAQ === idx ? null : idx)
                    handleFAQClick(faq.answer)
                  }}
                  className='w-full text-left p-3 bg-white hover:bg-red-50 rounded-lg border border-red-200 transition-all duration-300 hover:shadow-md hover:border-red-300'
                >
                  <p className='text-sm font-medium text-slate-700 flex items-center justify-between'>
                    <span>{faq.question}</span>
                    <span className='text-red-600'>→</span>
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className='p-6 bg-white border-t border-red-100'>
          <div className='flex gap-3'>
            <input 
              className='flex-1 p-3 border-2 border-red-200 rounded-xl focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all duration-300 placeholder-slate-400'
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder='Ask me anything about internships, interviews...'
              disabled={loading}
            />
            <button 
              onClick={send}
              disabled={loading || !input.trim()}
              className='btn-primary px-6 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2'
            >
              <span>Send</span>
              <span>✈️</span>
            </button>
          </div>
          <p className='text-xs text-slate-500 mt-2'>💡 Tip: Click an FAQ or type your question</p>
        </div>
      </div>
    </div>
  )
}

