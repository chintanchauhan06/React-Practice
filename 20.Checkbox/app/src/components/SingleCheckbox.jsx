import { useState } from "react"

const SingleCheckbox = () => {

    const [isChecked,setIsChecked] = useState(false)

    const onChange = (e)=>{
        setIsChecked(e.target.checked)
    }

  return (
    <div>

        <label htmlFor="cb">
            <input 
            type="checkbox" 
            id="cb"
            checked = {isChecked} 
            onChange={onChange}
            />
            Terms and Condition
        </label>
      
    </div>
  )
}

export default SingleCheckbox
