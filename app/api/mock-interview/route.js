export async function POST(req){
  const body = await req.json().catch(()=>({}));
  const answer = body.answer || ''
  const score = 65 + (answer.length % 30)
  return new Response(JSON.stringify({
    score,
    highlights: ['Clear structure', 'Some filler words'],
    rewrite: 'Improved: I am a data analyst with 3 years experience...'
  }), { status: 200, headers: { 'Content-Type': 'application/json' } })
}

