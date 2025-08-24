import React from 'react'
import spinneri from './1spinner.gif';

const Spinner =()=> {
 
    return (
      <div className='text-center z-index-5'>
        <img src={spinneri} alt="loading" />
      </div>
    )
  }
export default Spinner;