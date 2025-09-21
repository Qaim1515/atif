import React from 'react'

const page = () => {
  return (
    <div><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/sunny.jpg" alt="" width="100" height="300"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg red-900 red:dark:text-red-200">
        “my name is khan but i am not a terrorist”
      </p>
    </blockquote>
    <figcaption className="red-900 red:dark:text-red-200 font-medium">
      <div className="text red-700 red:text-red-500">
        sunny
      </div>
      <div className="text blue-700 dark:text-blue-500">
        CEO at Company Inc
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page