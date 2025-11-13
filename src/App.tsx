
import './App.css'

function App() {

  return (
    <>
    <div  className="flex justify-center items-center min-h-screen bg-gray-900">
    <div className=" bg-black text-white border-4 border-blue-800 p-4 mx-auto w-[250px] ">
    <div className='border-3 border-blue-800 text-center p-1.5'>
      <p>More from youtube</p>
    </div>
    <div className='mt-2  space-y-2 '>
    <div className='flex items-center justify-center gap-4 rounded-3xl cursor-pointer py-1 px-2 hover:bg-gray-100/15  '>
      <img className='h-8 ' src="/images/premium.png" alt="" />
      <p>Youtube Premium</p>
    </div>
    <div className='flex items-center justify-center gap-4 rounded-3xl cursor-pointer py-1 px-2 hover:bg-gray-100/15  '>
      <img className='h-8 ' src="/images/premium.png" alt="" />
      <p>Youtube Premium</p>
    </div>
    <div className='flex items-center justify-center gap-4 rounded-3xl cursor-pointer py-1 px-2 hover:bg-gray-100/15  '>
      <img className='h-8 ' src="/images/premium.png" alt="" />
      <p>Youtube Premium</p>
    </div>
    <div className='flex items-center justify-center gap-4 rounded-3xl cursor-pointer py-1 px-2 hover:bg-gray-100/15  '>
      <img className='h-8 ' src="/images/premium.png" alt="" />
      <p>Youtube Premium</p>
    </div>
    </div>
    </div>
    </div>
    </>
  )
}

export default App
