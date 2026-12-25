import {useState,useEffect} from "react";


function Counter({take,onIncrement}) {

  const goldBtn = `h-8 rounded-lg font-bold text-center text-[#5C3D0A]
  bg-[linear-gradient(135deg,#B8892E_0%,#E2C26E_42%,#F6E3A8_50%,#E2C26E_58%,#B8892E_100%)]
  border-b-1 border-[#8A6214] shadow-lg
  transition hover:brightness-103
  active:translate-y-1 active:border-b-0 active:shadow-md w-15`;
return (
  <>
    {/*Counter Container */}
    <div className="border-2 border-[#D4AF37] bg-gradient-to-b from-white to-[#FBF5E6]
      flex justify-end flex-wrap gap-2 h-full w-64
      shadow-xl rounded-xl px-4 py-2
      transition hover:-translate-y-1 hover:shadow-2xl">

      {/* Counter Display*/}
      <p className="border border-[#D4AF37] bg-white shadow-inner
        text-xl font-bold w-full
        bg-[linear-gradient(135deg,#BF953F,#FCF6BA,#B38728,#FBF5B7,#AA771C)]
        bg-clip-text text-transparent
        text-center rounded-lg px-4 py-2 my-4 h-10">
        Value
      </p>
      {/* Management Buttons */}
        <div className="flex gap-2  w-full">
        <button className={goldBtn}>
            reset      
        </button>
        <button className={goldBtn}>
            save
        </button>
        <button className={goldBtn}>
           undo   
        </button> 
        </div>
      {/* Increment Button */}
      <button onClick={onIncrement} className="
        bg-[linear-gradient(135deg,#B8892E_0%,#E2C26E_42%,#F6E3A8_50%,#E2C26E_58%,#B8892E_100%)]
        border-b-4 border-[#8A6214] shadow-lg
        text-xl font-bold text-[#5C3D0A]
        text-center rounded-lg px-4 py-2  h-40 w-30
        transition hover:brightness-103
        active:translate-y-1 active:border-b-0 active:shadow-md">
        Mark+
      </button>
    </div>
    
  </>
)

}

export default Counter