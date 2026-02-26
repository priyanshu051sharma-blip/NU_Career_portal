# 🎯 Next Steps - Action Plan

## You Now Have ✅

1. **Frontend** - Next.js app with beautiful UI (port 3003)
2. **Backend** - Express.js API (port 5000) 
3. **Database** - MongoDB ready for setup

---

## 🚀 What To Do Now (Step-by-Step)

### **STEP 1: Start Backend Server** (5 minutes)

#### Option A: Fresh Start
```bash
# Terminal 1: Navigate to backend
cd nucareer-backend

# Install dependencies (first time only)
npm install

# Start the server
npm run dev
```

**Expected Output:**
```
✓ Server running on http://localhost:5000
✓ MongoDB connected successfully
✓ CORS enabled for: http://localhost:3003
```

#### Option B: Already Have Dependencies?
```bash
cd nucareer-backend
npm run dev
```

---

### **STEP 2: Verify Backend is Running** (2 minutes)

Open your browser and test:
```
http://localhost:5000/api/health
```

**Expected Response:**
```json
{
  "status": "Backend is running",
  "timestamp": "2025-11-15T..."
}
```

✅ If you see this, backend is working!

---

### **STEP 3: Start Frontend Server** (2 minutes)

#### In a NEW Terminal:
```bash
# Terminal 2: Navigate to frontend
cd nucareer-frontend-A5

# Start frontend
npm run dev
```

**Expected Output:**
```
✓ Ready in 2.5s
✓ Compiled / in 1.2s
```

Then open: `http://localhost:3003`

---

### **STEP 4: Configure Frontend API** (5 minutes)

#### Create/Update `.env.local` in `nucareer-frontend-A5/`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**File location:**
```
nucareer-frontend-A5/
├── .env.local          ← Create this file
├── app/
├── components/
└── ...
```

---

### **STEP 5: Test Authentication** (10 minutes)

#### Test Registration:
1. Open `http://localhost:3003`
2. Click "Register" (or go to `/register`)
3. Fill in form:
   - Name: Test User
   - Email: test@example.com
   - Password: password123

4. **Expected**: Redirect to dashboard

#### Test Login:
1. Logout (if logged in)
2. Go to `/login`
3. Email: test@example.com
4. Password: password123

5. **Expected**: Redirect to dashboard with data

✅ If this works, frontend-backend is connected!

---

## 🔧 Detailed Integration Tasks

### Task 1: Create API Utility File (10 min)

Create `nucareer-frontend-A5/lib/api.js`:

```javascript
import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL

export const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000
})

// Add token to all requests
apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

// Handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      // Redirect to login if needed
    }
    return Promise.reject(error)
  }
)

export default apiClient
```

---

### Task 2: Update Login Page (15 min)

Update `nucareer-frontend-A5/app/login/page.js`:

```javascript
'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import AuthCard from '../../components/AuthCard'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
        { email, password }
      )

      if (response.data.token) {
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.user))
        router.push('/dashboard')
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCard title='Welcome Back'>
      {error && <div className='p-3 bg-red-100 text-red-700 rounded mb-4'>{error}</div>}
      <form className='space-y-4' onSubmit={handleLogin}>
        <div>
          <label className='block text-sm font-medium text-slate-700 mb-2'>Email Address</label>
          <input 
            className='w-full px-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500'
            placeholder='you@example.com'
            type='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        
        <div>
          <label className='block text-sm font-medium text-slate-700 mb-2'>Password</label>
          <input 
            className='w-full px-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500'
            placeholder='••••••••'
            type='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button 
          type='submit'
          disabled={loading}
          className='w-full btn-primary py-3 rounded-lg font-semibold disabled:opacity-50'
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    </AuthCard>
  )
}
```

---

### Task 3: Update Register Page (15 min)

Similar to login but with extra field:

```javascript
'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import AuthCard from '../../components/AuthCard'

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/register`,
        form
      )

      if (response.data.token) {
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.user))
        router.push('/dashboard')
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCard title='Create Account'>
      {error && <div className='p-3 bg-red-100 text-red-700 rounded mb-4'>{error}</div>}
      <form className='space-y-4' onSubmit={handleRegister}>
        <div>
          <label className='block text-sm font-medium text-slate-700 mb-2'>Full Name</label>
          <input 
            name='name'
            className='w-full px-4 py-3 border-2 border-indigo-200 rounded-lg'
            placeholder='John Doe'
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-slate-700 mb-2'>Email Address</label>
          <input 
            name='email'
            className='w-full px-4 py-3 border-2 border-indigo-200 rounded-lg'
            placeholder='you@example.com'
            type='email'
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-slate-700 mb-2'>Password</label>
          <input 
            name='password'
            className='w-full px-4 py-3 border-2 border-indigo-200 rounded-lg'
            placeholder='••••••••'
            type='password'
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-slate-700 mb-2'>Confirm Password</label>
          <input 
            name='confirmPassword'
            className='w-full px-4 py-3 border-2 border-indigo-200 rounded-lg'
            placeholder='••••••••'
            type='password'
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />
        </div>

        <button 
          type='submit'
          disabled={loading}
          className='w-full btn-primary py-3 rounded-lg font-semibold disabled:opacity-50'
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>
    </AuthCard>
  )
}
```

---

### Task 4: Create Protected Route Wrapper (10 min)

Create `nucareer-frontend-A5/components/ProtectedRoute.jsx`:

```javascript
'use client'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function ProtectedRoute({ children }) {
  const router = useRouter()
  const [isAuthed, setIsAuthed] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
    } else {
      setIsAuthed(true)
    }
  }, [router])

  if (!isAuthed) {
    return <div className='flex items-center justify-center h-screen'>Loading...</div>
  }

  return children
}
```

---

### Task 5: Update Dashboard Page (20 min)

Update `nucareer-frontend-A5/app/dashboard/page.js`:

```javascript
'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import apiClient from '../../lib/api'
import ProtectedRoute from '../../components/ProtectedRoute'

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    fetchDashboard()
  }, [])

  const fetchDashboard = async () => {
    try {
      const response = await apiClient.get('/dashboard')
      setDashboard(response.data.dashboard)
    } catch (error) {
      console.error('Failed to fetch dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/login')
  }

  if (loading) {
    return <div className='flex items-center justify-center h-screen'>Loading dashboard...</div>
  }

  return (
    <ProtectedRoute>
      <div className='min-h-screen bg-gradient-to-br from-white via-[#fff7f7] to-[#fff5f5] py-8'>
        <div className='max-w-6xl mx-auto px-4'>
          <div className='flex justify-between items-center mb-8'>
            <h1 className='text-4xl font-bold text-slate-800'>
              Welcome, {dashboard?.user.name}! 👋
            </h1>
            <button
              onClick={handleLogout}
              className='px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700'
            >
              Logout
            </button>
          </div>

          {/* Stats Grid */}
          <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mb-8'>
            <div className='card-gradient p-6 rounded-lg'>
              <h3 className='text-slate-600 mb-2'>Resumes</h3>
              <p className='text-3xl font-bold text-red-600'>{dashboard?.stats.resumesCount || 0}</p>
            </div>
            <div className='card-gradient p-6 rounded-lg'>
              <h3 className='text-slate-600 mb-2'>Interviews</h3>
              <p className='text-3xl font-bold text-red-600'>{dashboard?.stats.interviewsCount || 0}</p>
            </div>
            <div className='card-gradient p-6 rounded-lg'>
              <h3 className='text-slate-600 mb-2'>Completed</h3>
              <p className='text-3xl font-bold text-red-600'>{dashboard?.stats.completedInterviews || 0}</p>
            </div>
            <div className='card-gradient p-6 rounded-lg'>
              <h3 className='text-slate-600 mb-2'>Best Score</h3>
              <p className='text-3xl font-bold text-red-600'>{dashboard?.stats.bestInterviewScore || 0}</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className='card-gradient p-6 rounded-lg'>
            <h2 className='text-2xl font-bold mb-4'>Recent Activity</h2>
            <p className='text-slate-600'>Your recent resumes and interviews will appear here.</p>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
```

---

## 📋 Checklist - Complete These Tasks

- [ ] **Task 1**: Create `lib/api.js` for API client
- [ ] **Task 2**: Update login page with real API
- [ ] **Task 3**: Update register page with real API
- [ ] **Task 4**: Create ProtectedRoute component
- [ ] **Task 5**: Update dashboard page

---

## 🧪 Testing Order

### 1️⃣ Test Backend (5 min)
```bash
# Terminal 1: Start backend
cd nucareer-backend
npm run dev

# In browser: http://localhost:5000/api/health
# Expected: { "status": "Backend is running" }
```

### 2️⃣ Test Frontend (5 min)
```bash
# Terminal 2: Start frontend
cd nucareer-frontend-A5
npm run dev

# In browser: http://localhost:3003
# Expected: Home page loads
```

### 3️⃣ Test Registration (5 min)
```
1. Go to http://localhost:3003/register
2. Fill form with test data
3. Click "Create Account"
4. Should redirect to /dashboard
5. Should see user name displayed
```

### 4️⃣ Test Login (5 min)
```
1. Logout (if on dashboard)
2. Go to http://localhost:3003/login
3. Enter credentials
4. Click "Sign In"
5. Should redirect to /dashboard
```

### 5️⃣ Test Dashboard (5 min)
```
1. Check if user name displays
2. Check if stats show (even if 0)
3. Check if logout button works
4. Click logout → Should go to login
```

---

## 🐛 If Something Breaks

### "Cannot find module 'axios'"
```bash
npm install axios
```

### "NEXT_PUBLIC_API_URL is undefined"
```bash
# Create/check .env.local in nucareer-frontend-A5/
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Restart npm run dev
```

### "Connection refused - API not running"
```bash
# Make sure backend is running on port 5000
cd nucareer-backend
npm run dev
```

### "401 Unauthorized"
```bash
# Token not being sent properly
# Check if localStorage has token
# Verify Authorization header in API calls
```

---

## 📚 Documentation to Read

While testing, read these in order:

1. **Backend**: `nucareer-backend/START_HERE.md` (5 min)
2. **API**: `nucareer-backend/API_DOCUMENTATION.md` (30 min)
3. **Integration**: `nucareer-backend/INTEGRATION_GUIDE.md` (60 min)

---

## 🎯 Expected Timeline

| Step | Time | Status |
|------|------|--------|
| Start backend | 5 min | ⏱️ |
| Start frontend | 5 min | ⏱️ |
| Create API client | 10 min | ⏱️ |
| Update login/register | 30 min | ⏱️ |
| Create protected route | 10 min | ⏱️ |
| Update dashboard | 20 min | ⏱️ |
| Test all flows | 30 min | ⏱️ |
| **Total** | **~2 hours** | 🎯 |

---

## ✅ When You're Done

You'll have:
- ✅ Backend running on port 5000
- ✅ Frontend running on port 3003
- ✅ Real authentication working
- ✅ Dashboard displaying data
- ✅ Logout functionality
- ✅ Protected routes

Then you can integrate:
- Resume upload & analysis
- Profile analysis
- Mock interviews
- Alumni network
- Learning resources

---

## 🚀 Ready to Start?

1. **Open Terminal 1**: Start backend
   ```bash
   cd nucareer-backend && npm run dev
   ```

2. **Open Terminal 2**: Start frontend
   ```bash
   cd nucareer-frontend-A5 && npm run dev
   ```

3. **Follow Tasks 1-5** above

4. **Test everything** following the checklist

5. **Read the docs** while testing

---

## 💬 Next Questions?

- "My API isn't connecting?" → Check `INTEGRATION_GUIDE.md`
- "What endpoints are available?" → Check `API_DOCUMENTATION.md`
- "How do I add more features?" → Check `BACKEND_SUMMARY.md`

---

**Ready? Let's go!** 🚀

Start with: Terminal 1 - `cd nucareer-backend && npm run dev`
