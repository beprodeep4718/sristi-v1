

const Navbar = () => {
  return (
    <div className='w-full fixed top-0 left-0 z-10 flex items-center justify-center'>
      <div className="max-w-6xl w-full px-6 md:px-10 lg:px-20 flex items-center justify-end py-4">
          <div className='flex items-center gap-4'>
              <div className='h-20 w-20'>
                <img src="/images/college-logo.png" className='w-full h-full object-cover rounded-full' alt="College Logo" />
              </div>
              <div className='h-20 w-20'>
                <img src="/images/sristi-logo2.png" className='w-full h-full object-cover rounded-full' alt="College Logo" />
              </div>
          </div>
      </div>
    </div>
  )
}

export default Navbar