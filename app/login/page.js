import AuthCard from '../../components/AuthCard'

export default function LoginPage(){
  return (
    <AuthCard title='Welcome Back'>
      <form className='space-y-4'>
        <div>
          <label className='block text-sm font-medium text-slate-700 mb-2'>Email Address</label>
          <input 
            className='w-full px-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 placeholder-slate-400'
            placeholder='you@example.com'
            type='email'
            required
          />
        </div>
        
        <div>
          <label className='block text-sm font-medium text-slate-700 mb-2'>Password</label>
          <input 
            className='w-full px-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 placeholder-slate-400'
            placeholder='••••••••'
            type='password'
            required
          />
        </div>

        <div className='flex items-center justify-between text-sm'>
          <label className='flex items-center gap-2 text-slate-700'>
            <input type='checkbox' className='w-4 h-4 rounded border-indigo-300' />
            Remember me
          </label>
          <a href='#' className='text-indigo-600 hover:text-purple-600 font-semibold'>Forgot password?</a>
        </div>

        <button 
          type='submit'
          className='w-full btn-primary py-3 rounded-lg font-semibold transition-all duration-300'
        >
          Sign In
        </button>
      </form>
    </AuthCard>
  )
}
