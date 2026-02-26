"use client"
import { useState } from 'react'
import ResumePreview from '../../components/ResumePreview'

export default function ProfilePage(){
  const [file, setFile] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [generated, setGenerated] = useState(null)
  const [resumeFeedback, setResumeFeedback] = useState(null)
  const [mediaFile, setMediaFile] = useState(null)
  const [mediaAnalysis, setMediaAnalysis] = useState(null)
  const [profileAnalysis, setProfileAnalysis] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  
  function handleResumeUpload(f){
    const selected = f?.[0] || null
    setFile(selected)
    if(selected){
      setResumeFeedback({ score: 82, strengths: ['Clear headings','Well-structured experience'], improvements: ['Add metrics','Use stronger action verbs'] })
      setProfileAnalysis(null)
    } else {
      setResumeFeedback(null)
      setProfileAnalysis(null)
    }
  }

  async function analyzeProfile(){
    if(!file) return
    setIsAnalyzing(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    const analysis = {
      overallScore: 82,
      keySkills: ['JavaScript', 'React', 'Node.js', 'Problem Solving', 'Team Collaboration'],
      strengths: [
        { title: 'Technical Depth', desc: 'Strong programming fundamentals with 3+ years experience' },
        { title: 'Communication', desc: 'Clear articulation of projects and impact with metrics' },
        { title: 'Growth Mindset', desc: 'Evidence of learning new technologies and frameworks' }
      ],
      improvements: [
        { title: 'Quantify Impact', desc: 'Add more metrics and measurable outcomes to projects' },
        { title: 'System Design', desc: 'Include architecture design and scalability discussions' },
        { title: 'Leadership', desc: 'Highlight mentoring or team lead experience if applicable' }
      ],
      careerRecommendations: [
        { role: 'Senior Full-Stack Engineer', match: '92%', desc: 'Your skills align perfectly with senior roles' },
        { role: 'Tech Lead / Architect', match: '78%', desc: 'Consider adding system design projects' },
        { role: 'Product Engineer', match: '85%', desc: 'Strong product sense evident in project descriptions' }
      ],
      nextSteps: [
        'Build a system design project and document the architecture',
        'Contribute to open-source to demonstrate leadership and mentoring',
        'Take a course on advanced algorithms or distributed systems',
        'Record mock interview videos to improve communication clarity'
      ]
    }
    setProfileAnalysis(analysis)
    setIsAnalyzing(false)
  }

  function handleMediaUpload(f){
    const selected = f?.[0] || null
    setMediaFile(selected)
    if(selected){
      setMediaAnalysis({ posture: 7.5, confidence: 8.2, notes: 'Good posture, speak a bit slower and add pausing for emphasis.' })
    } else {
      setMediaAnalysis(null)
    }
  }

  async function analyzeMedia(){
    if(!mediaFile) return
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-white via-[#fff7f7] to-[#fff5f5] py-8'>
      <div className='max-w-6xl mx-auto px-4'>
        <div className='mb-10 animate-fadeInUp'>
          <h1 className='text-4xl font-bold mb-2 text-slate-800'>
            <span className='gradient-text'>Profile & Resume</span>
          </h1>
          <p className='text-slate-600'>Manage your professional information and create an impressive resume</p>
        </div>

        <div className='mb-8 animate-fadeInUp'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            <div className='card-gradient rounded-2xl p-6 shadow-lg flex flex-col'>
              <h3 className='text-lg font-semibold text-slate-800 mb-2'>Upload Resume</h3>
              <p className='text-sm text-slate-600 mb-4'>PDF, DOC or DOCX. Get instant AI feedback.</p>
              <label className='mt-auto w-full cursor-pointer'>
                <div className='w-full border-2 border-dashed border-indigo-200 rounded-md py-4 text-center'>
                  <p className='font-semibold text-slate-700'>Click to upload or drag and drop</p>
                  <p className='text-xs text-slate-500'>Max 5MB</p>
                </div>
                <input type='file' accept='.pdf,.doc,.docx' className='hidden' onChange={e => handleResumeUpload(e.target.files)} />
              </label>
              {file && (<div className='mt-4 text-sm text-slate-700'>Uploaded: {file.name}</div>)}
            </div>

            <div className='card-gradient rounded-2xl p-6 shadow-lg flex flex-col'>
              <h3 className='text-lg font-semibold text-slate-800 mb-2'>Generate Resume</h3>
              <p className='text-sm text-slate-600 mb-4'>Quickly generate a polished resume from basic details.</p>
              {!showForm ? (
                <button onClick={() => setShowForm(true)} className='btn-primary mt-auto py-3 rounded-lg font-semibold'>Create New Resume</button>
              ) : (
                <form onSubmit={e => { e.preventDefault(); setGenerated({name: e.target.name.value, email: e.target.email.value}); setShowForm(false); }} className='space-y-3'>
                  <input name='name' placeholder='Full name' required className='w-full px-3 py-2 border rounded-md' />
                  <input name='email' placeholder='Email' type='email' required className='w-full px-3 py-2 border rounded-md' />
                  <div className='flex gap-2'>
                    <button type='submit' className='btn-primary flex-1 py-2 rounded-md'>Generate</button>
                    <button type='button' onClick={() => setShowForm(false)} className='px-4 py-2 border rounded-md'>Cancel</button>
                  </div>
                </form>
              )}
            </div>

            <div className='card-gradient rounded-2xl p-6 shadow-lg flex flex-col'>
              <h3 className='text-lg font-semibold text-slate-800 mb-2'>Upload Voice / Video</h3>
              <p className='text-sm text-slate-600 mb-4'>Short clip for AI analysis of posture and confidence.</p>
              <div className='mt-auto flex gap-3'>
                <label className='px-4 py-2 bg-red-50 border border-red-100 rounded-lg cursor-pointer'>
                  <input type='file' accept='audio/*,video/*' className='hidden' onChange={e => handleMediaUpload(e.target.files)} />
                  Upload Media
                </label>
                <button onClick={analyzeMedia} className='btn-primary px-4 py-2 rounded-lg'>Analyze</button>
              </div>
              {mediaFile && <div className='mt-3 text-sm text-slate-700'>{mediaFile.name}</div>}
            </div>
          </div>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
          <div>
            <div className='card-gradient rounded-2xl p-6 shadow-lg animate-slideInLeft'>
              <h3 className='text-xl font-semibold text-slate-800 mb-2'>Analyze Your Profile</h3>
              <p className='text-sm text-slate-600 mb-4'>Upload your resume above and click the button below to get AI-powered insights.</p>
              <button 
                onClick={analyzeProfile} 
                disabled={!file || isAnalyzing}
                className={`w-full py-3 rounded-lg font-semibold ${file && !isAnalyzing ? 'btn-primary' : 'bg-gray-300 text-gray-600 cursor-not-allowed'}`}
              >
                {isAnalyzing ? 'Analyzing...' : 'Analyze Profile'}
              </button>
            </div>
          </div>

          <div>
            <div className='sticky top-24 space-y-6'>
              {generated && (
                <div className='card-gradient rounded-2xl p-6 shadow-lg animate-slideInRight'>
                  <h3 className='text-xl font-bold text-slate-800 mb-4'>Preview</h3>
                  <ResumePreview data={generated} />
                </div>
              )}

              {resumeFeedback && (
                <div className='card-gradient rounded-2xl p-6 shadow-lg animate-fadeInUp'>
                  <h3 className='text-xl font-bold mb-3'>Resume Feedback</h3>
                  <p className='text-sm text-slate-600 mb-3'>Score: <span className='font-bold text-red-600'>{resumeFeedback.score}</span></p>
                  <div className='grid grid-cols-1 gap-2'>
                    {resumeFeedback.strengths.map((s, i) => (
                      <div key={i} className='p-3 bg-white border border-red-100 rounded-lg'> {s}</div>
                    ))}
                    {resumeFeedback.improvements.map((s, i) => (
                      <div key={i} className='p-3 bg-red-50 border border-red-100 rounded-lg'> {s}</div>
                    ))}
                  </div>
                </div>
              )}

              {profileAnalysis && (
                <div className='card-gradient rounded-2xl p-6 shadow-lg animate-slideInUp'>
                  <h3 className='text-xl font-bold text-slate-800 mb-4'>Profile Analysis</h3>
                  
                  <div className='mb-6 p-4 bg-gradient-to-r from-red-50 to-red-100 rounded-lg'>
                    <p className='text-sm font-semibold text-slate-700'>Overall Profile Score</p>
                    <p className='text-3xl font-bold text-red-600'>{profileAnalysis.overallScore}/100</p>
                  </div>

                  <div className='mb-6'>
                    <h4 className='text-sm font-semibold text-slate-800 mb-2'>Key Skills</h4>
                    <div className='flex flex-wrap gap-2'>
                      {profileAnalysis.keySkills.map((skill, i) => (
                        <span key={i} className='px-3 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-full'>{skill}</span>
                      ))}
                    </div>
                  </div>

                  <div className='mb-6'>
                    <h4 className='text-sm font-semibold text-slate-800 mb-2'>Strengths</h4>
                    <div className='space-y-2'>
                      {profileAnalysis.strengths.map((str, i) => (
                        <div key={i} className='p-3 bg-green-50 border-l-4 border-green-600 rounded'>
                          <p className='font-semibold text-slate-800 text-sm'>{str.title}</p>
                          <p className='text-xs text-slate-600'>{str.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className='mb-6'>
                    <h4 className='text-sm font-semibold text-slate-800 mb-2'>Improvements</h4>
                    <div className='space-y-2'>
                      {profileAnalysis.improvements.map((imp, i) => (
                        <div key={i} className='p-3 bg-yellow-50 border-l-4 border-yellow-600 rounded'>
                          <p className='font-semibold text-slate-800 text-sm'>{imp.title}</p>
                          <p className='text-xs text-slate-600'>{imp.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className='mb-6'>
                    <h4 className='text-sm font-semibold text-slate-800 mb-2'>Career Paths</h4>
                    <div className='space-y-2'>
                      {profileAnalysis.careerRecommendations.map((rec, i) => (
                        <div key={i} className='p-3 bg-blue-50 border-l-4 border-blue-600 rounded'>
                          <div className='flex justify-between items-start'>
                            <div>
                              <p className='font-semibold text-slate-800 text-sm'>{rec.role}</p>
                              <p className='text-xs text-slate-600'>{rec.desc}</p>
                            </div>
                            <span className='text-xs font-bold text-blue-600'>{rec.match}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className='text-sm font-semibold text-slate-800 mb-2'>Next Steps</h4>
                    <ol className='space-y-2'>
                      {profileAnalysis.nextSteps.map((step, i) => (
                        <li key={i} className='text-xs text-slate-700 p-2 bg-slate-50 rounded flex gap-2'>
                          <span className='font-bold text-red-600'>{i + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
