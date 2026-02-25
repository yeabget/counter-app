import { useEffect, useState } from 'react'

export default function Counter() {
    const [count,setCount]=useState(()=>{
        let saved=localStorage.getItem("count")
        return saved?JSON.parse(saved):0
        
    })
    useEffect(()=>{
        localStorage.setItem("count",JSON.stringify(count))
    },[count])
    const increament=()=>{
        setCount(count+1);
    }
     const reset=()=>{
        setCount(0);
    }
     const decreament=()=>{
        if(count>0){
        setCount(count-1);
        }
    }
  return (
    <div className='container'>
        <div className='box'>
      <h1 className='title'>Counter</h1>
      <h1 className='count'>{count}</h1>
      <div className='btn-group'>
        <button onClick={increament}>Increase</button>
         <button onClick={reset}>Reset</button>
          <button onClick={decreament}>Decrease</button>
      </div>
      </div>
    </div>
  )
}
