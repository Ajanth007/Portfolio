import React from 'react'

const notfound = () => {
  return (
    <>
      <main className="flex min-h-[100dvh] w-full flex-col items-center justify-center bg-[#f2f2f2] px-4 py-10 text-center">
      {/* Small pill */}
      <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm text-neutral-800 sm:text-base">
        <span className="h-2.5 w-2.5 rounded-full bg-[#2a2a2a]" aria-hidden />
        404
      </div>

      {/* Big number */}
      <h1
        className="mt-[clamp(4px,1vw,12px)] text-[length:clamp(96px,24vw,300px)]
                   font-normal leading-none tracking-tight text-[#232323]"
      >
        404
      </h1>

      {/* Message */}
      <h2 className="mt-[clamp(12px,2.5vw,28px)] text-[length:clamp(20px,3.2vw,32px)] font-normal text-neutral-900">
        Oops... Something Went Wrong.
      </h2>
      <p className="mt-2 text-[length:clamp(14px,1.8vw,18px)] text-neutral-500 sm:mt-3">
        We can't find the page you're looking for.
      </p>

      {/* Button */}
      <a
        href="/"
        className="mt-[clamp(20px,3vw,32px)] flex items-center gap-3 rounded-full
                   bg-[#2a2a2a] px-6 py-3 text-sm text-white
                   transition-colors duration-300 hover:bg-neutral-700
                   focus-visible:outline focus-visible:outline-2
                   focus-visible:outline-offset-2 focus-visible:outline-[#2a2a2a]
                   sm:px-8 sm:py-4 sm:text-base"
      >
        Go Back Home <span aria-hidden>↗</span>
      </a>
    </main></>
  )
}

export default notfound