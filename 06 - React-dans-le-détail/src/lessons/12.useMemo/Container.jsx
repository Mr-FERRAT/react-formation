import Calculation from "./Calculation"
import "./Container.css"
import { useState } from "react"
export default function Container() {

  const [count, setCount] = useState(0)
  return (
    <div>
      <Calculation/>
      <button onClick={e=> setCount (count + 1)}>Incr</button>
    </div>
  )
}
