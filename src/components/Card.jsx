import React from 'react'

const Card = (props) => {
  return (
    <div>
        <a href={props.elem.url} target="_blank" rel="noreferrer">    
            <div className='h-60 w-65 m-4 inline-block overflow-hidden rounded-xl'>
                <img className='w-full h-full object-cover' src={props.elem.download_url} alt="" />
            </div>
            <h3 className='text-center font-bold font-lg'>{props.elem.author}</h3>
        </a>
    </div>
  )
}

export default Card
