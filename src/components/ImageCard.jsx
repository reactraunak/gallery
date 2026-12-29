import React from 'react'

function ImageCard({elem}) {
  return (
    <a href={elem.url} target='_blank'>
      <div>
        <div className='flex flex-col items-center w-full h-auto object-cover hover:scale-105 transition-transform duration-300 relative ' >
          <img className='h-full w-full object-center ' src={elem.download_url} alt="" /> 
          <h1 className=' flex items-center  font-bold text-lg'>{elem.author}</h1>
        </div>
      </div>
      </a>
  )
}

export default ImageCard
