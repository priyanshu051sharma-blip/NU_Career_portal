import AuthCard from '../../components/AuthCard'

export default function RegisterPage(){
  return (
    <AuthCard title='Create Your Account'>
      <form className='space-y-4'>
        <div>
          <label className='block text-sm font-medium text-slate-700 mb-2'>Full Name</label>
          <input 
            className='w-full px-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 placeholder-slate-400'
            placeholder='John Doe'
            required
          />
        </div>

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
          <label className='block text-sm font-medium text-slate-700 mb-2'>Branch / Department</label>
          <select className='w-full px-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 text-slate-700'>
            <option value=''>Select your branch</option>
            <option value='cse'>Computer Science</option>
            <option value='ece'>Electronics</option>
            <option value='me'>Mechanical</option>
            <option value='ce'>Civil</option>
            <option value='other'>Other</option>
          </select>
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

        <label className='flex items-center gap-2 text-slate-700'>
          <input type='checkbox' className='w-4 h-4 rounded border-indigo-300' required />
          <span className='text-sm'>I agree to the Terms of Service and Privacy Policy</span>
        </label>

        <button 
          type='submit'
          className='w-full btn-primary py-3 rounded-lg font-semibold transition-all duration-300'
        >
          Create Account
        </button>
      </form>
    </AuthCard>
  )
}
