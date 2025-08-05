
import './App.css'
import Header from './components/Header'
import hero from '../public/hero.svg'
import google from './assets/google.png'
import microsoft from './assets/microsoft.png'



function App() {


  return (
    <>
    <Header/>
    <div className='md:flex justify-between mt-12'>
      <div className='pl-10 md:pl-30 pt-1'>
        <p className='w-[501px] text-[#526a6e] text-[38px]  text-center md:text-left md:text-[48px] leading-tight'>
        Welcome to your  professional network        </p>
        <button className='flex justify-center gap-3 w-[400px] h-[40px] border-0 rounded-full bg-blue-500 items-center mt-5'><img src={google} className='w-9 h-9 border-0 rounded-full p-2 bg-white' alt="" /><p className='text-sm text-white font-semibold'>Continue with Google</p></button>
        <button className='flex justify-center gap-3 w-[400px] h-[42px] border-2 border-gray-500 rounded-full  items-center mt-5 '><img src={microsoft} className='w-4 h-4' alt="" /><p className='text-gray-600 font-semibold'>Continue with Microsoft</p></button>
        <button className='flex justify-center gap-3 w-[400px] h-[42px] border-2 border-gray-500 rounded-full  items-center mt-5 mb-5'><p className='text-gray-600 font-semibold'>Sign in with email</p></button>
        <div className='mt-5 mb-5  text-xs md:-ml-25 leading-snug relative justify-center text-center items-center text-gray-500'>By clicking Continue to join or sign in, you agree to LinkedIn’s <span className='font-semibold text-[#0a66c2]'>User <br/> Agreement</span>, <span className='font-semibold text-[#0a66c2]'>Privacy Policy</span>, and <span className='font-semibold text-[#0a66c2]'>Cookie Policy</span>.</div>
        <div className='mt-5 mb-5 relative md:-ml-25 text-center'>New to LinkedIn? <span className='text-[#0a66c2] font-semibold'>Join now</span></div>
      </div>
      <div><img className='relative  md:-mr-18 ml-30 w-[355px] h-[255px] md:w-[700px] md:h-[560px]' src={hero} alt="" /></div>
    </div>
      
    </>
  )
}

export default App
