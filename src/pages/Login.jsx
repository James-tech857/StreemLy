import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import { Link } from 'react-router-dom';
import streemly from '../assets/image/streemly.jpg';
import eye_open from '../assets/image/eye_open.webp'
import eye_close from '../assets/image/eye_close.webp'
function Login(){
  const navigate=useNavigate()
  const[email, setEmail]=useState('')
  const[password, setPassword]=useState('')
  const[login,isLogin]=useState('')
  const [showPassword, setShowPassword] = useState(false)
  // const[Loading,setLoading]=useState("")


  function handleLoading(){
    isLogin("Loading...")
    setTimeout(()=>navigate('/SignUp'),3000)
  }
  function handleEmail(Event){
    const Input=Event.target.value;
      setEmail(Input)
  }
  function handlePassword(Event){
    const Input=Event.target.value;
      setPassword(Input)
  }
  function handleSubmmit(e){
   e.preventDefault()
   const saveEmail=localStorage.getItem("email")
    const savePassword=localStorage.getItem("password")
   if(!email || !password){
    isLogin("Please fill in all fields!!!")
     setTimeout(() => isLogin(""), 1500)
   } else if(email===saveEmail && password===savePassword){
    isLogin("Login Successfully!!!")
    localStorage.setItem("isLoggedIn", "true")
    setTimeout(()=>navigate('/'),1500)
      }
    else{
    isLogin("Login Failed? try again later")
    setTimeout(() => isLogin(""), 1500)
   }
   return
  }
  return(
    <main className="w-full min-h-screen bg-gray-800 flex justify-center items-center p-4 sm:p-6">
      <div className="w-full max-w-sm md:w-98 h-auto bg-gray-900 p-4 sm:p-6 flex flex-col gap-3 sm:gap-4 rounded-lg relative">
        <div className='flex items-center gap-2'>
        <img src={`${streemly}`} alt="" className='w-8 h-8 sm:w-10 sm:h-10 rounded-xl' />
          <h2 className='flex items-center font-bold text-xl sm:text-2xl'>Streem <span className='text-red-600'>Ly</span></h2>
        </div>
    <h1 className="text-lg sm:text-xl">Welcome back</h1>
    <p className="text-sm sm:text-base">sign in to your account</p>
    <form  onSubmit={handleSubmmit}>

      <div className='flex flex-col w-full sm:w-62 gap-2' >
        <div className="flex flex-col">
      <label htmlFor="email" className='font-bold text-sm sm:text-base'>Email</label>
      <input type="email" value={email} id='email' onChange={handleEmail} placeholder="you@email.com"  className="w-full border border-slate-600 focus:bg-amber-50 focus:text-gray-800 font-bold outline-0 placeholder:text-gray-400 px-3 sm:px-4 py-1.5 sm:py-1 rounded-lg"/>
        </div>

        <div className="flex flex-col">
        <label htmlFor="password" className='font-bold text-sm sm:text-base'>Password</label>
        <div className="relative">
      <input type={showPassword ? "text" : "password"} value={password} id='password' onChange={handlePassword} placeholder="your password" className="w-full border border-slate-600 focus:bg-amber-50 focus:text-gray-800 font-bold outline-0 placeholder:text-gray-400 px-3 sm:px-4 pr-14 py-1.5 sm:py-1 rounded-lg peer"/>
      <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-red-500 hover:text-red-400 cursor-pointer pointer peer-focus:invert">
         <img
            src={showPassword ?  eye_open : /* your show icon */ eye_close}
            alt=""
            className="w-8 h-8 dark:invert focus:gray-900"
          />
      </button>
        </div>
        </div>

      </div>

      <div className='flex flex-wrap justify-between gap-2 my-2 text-xs sm:text-sm'>
        <div className='flex gap-2 items-center'>
        <p>Remember me</p>
        <input type="checkbox" className='w-4 h-4' />
        </div>
        <p className='text-red-600'>forgot password?</p>
      </div>

      <div className='flex w-full'>
      <button type='submit' className='bg-red-600 px-4 py-1.5 sm:py-1 w-full rounded-lg font-bold'>Login</button>
      </div>
      
      {login && (
  <div
    className={`w-64 h-28 p-4 flex flex-col justify-center rounded-lg shadow-lg text-center text-lg  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 ${
      login.includes("Successfully")
        ? "bg-green-600 text-white"
        : "bg-white text-red-600"
    }`}
  >
    <p>{login}</p>
  </div>
)}

      
    </form>
    <p className="text-sm sm:text-base">Don't have an account? <button type="button" onClick={handleLoading} className='text-red-600 font-bold'>Sign Up</button></p>
      </div>
    </main>
  )
}
export default Login
