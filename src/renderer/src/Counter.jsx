import {useState,useEffect} from "react";


function Counter({onSaveMarks, starredId,backToDash}) {
  // value to be displayed in the counter
  const [mark, setMark] = useState([]);


  //For Mark+ button, increment the counter value by 1
  function onIncrement() {
    const newMark = {
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      amount: 1

    }
    setMark([...mark, newMark])
    console.log("Mark+ clicked, new mark added:", newMark)
  }

  // For Undo button, decrement the counter value by 1
  function onUndo() {
    setMark(mark.slice(0, -1))
  }
  
  // For Reset button, reset the counter value to 0
  function onReset() {
    setMark([])
  }

  // For Save button, save the counter value to localStorage
  function onSave() {

    onSaveMarks(mark, starredId)
  }

  const value = mark.reduce((acc, m) => acc + m.amount, 0)

  const goldBtn = `h-8 rounded-lg font-bold text-center text-[#5C3D0A]
  bg-[linear-gradient(135deg,#B8892E_0%,#E2C26E_42%,#F6E3A8_50%,#E2C26E_58%,#B8892E_100%)]
  border-b-1 border-[#8A6214] shadow-lg
  transition hover:brightness-103
  active:translate-y-1 active:border-b-0 active:shadow-md`;





return (
  <>
    <div className="flex justify-end">
      <button className= {`h-8 rounded-lg font-bold text-center text-[#5C3D0A]
                           bg-[linear-gradient(135deg,#B8892E_10%,#E2C26E_18%,#F6E3A8_60%,#E2C26E_68%,#B8892E_90%)]
                           border-b-1 border-[#8A6214] shadow-lg
                           transition hover:brightness-103
                           active:translate-y-1 active:border-b-0 
                           active:shadow-md mb-2 flex-1  text-sm 
                           font-semibold rounded shadow-inner`}
              onClick={() => backToDash()}>
      {'<<'}
    </button>
    </div>
    
    <div className="border-2 border-[#D4AF37] bg-gradient-to-b from-white to-[#FBF5E6]
      flex justify-end flex-wrap gap-2 w-full
      shadow-xl rounded-xl p-3
      transition hover:-translate-y-0.5 hover:shadow-2xl">

      {/* Counter Display */}
      <p className="border border-[#D4AF37] shadow-inner
        text-xl font-bold w-full
        bg-[linear-gradient(135deg,#BF953F,#FCF6BA,#B38728,#FBF5B7,#AA771C)]
        bg-clip-text text-transparent
        text-center rounded-lg py-1.5">
        {value}
      </p>

      {/* Management Buttons */}
      <div className="flex gap-2 w-full">
      
        
        {/* Reset*/}
        <button className={`flex-1 w-15 ${goldBtn}`}
          onClick={() => onReset()}>
          reset</button>

        {/* Save */}     
        <button className={`flex-1 w-15 ${goldBtn}`}
          onClick={() => onSave()}>
          save</button>
        
        {/* Undo */}
        <button className={`flex-1 w-15 ${goldBtn}`}
          onClick={() => onUndo()}>
          undo</button>
      </div>

      {/* Increment Button */}
      <button onClick={() => onIncrement()} className="
        bg-[linear-gradient(135deg,#B8892E_0%,#E2C26E_42%,#F6E3A8_50%,#E2C26E_58%,#B8892E_100%)]
        border-b-4 border-[#8A6214] shadow-lg
        text-lg font-bold text-[#5C3D0A]
        rounded-lg px-4 py-2 w-28
        h-22
        transition hover:brightness-103
        active:translate-y-1 active:border-b-0 active:shadow-md">
        Mark+
      </button>
    </div>
  </>
 
)

}

export default Counter