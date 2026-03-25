import { useState } from "react"

const MultiCheckbox = () => {

    const [isHtml,setIsHtml] = useState(false)
    const [isCss,setIsCss] = useState(false)
    const [isJs,setIsJs] = useState(false)

  return (
    <div>

        <label htmlFor="html">
            <input 
            id="html" 
            type="checkbox" 
            checked={isHtml}
            onChange={(e)=>{
                setIsHtml(e.target.checked)
            }}
            />
            html
        </label>
        <br />
        <br />
        <label htmlFor="css">
            <input 
            id="css" 
            type="checkbox" 
            checked={isCss}
            onChange={(e)=>{
                setIsCss(e.target.checked)
            }}
            />
            css
        </label>
        <br />
        <br />
        <label htmlFor="js">
            <input 
            id="js" 
            type="checkbox" 
            checked={isJs}
            onChange={(e)=>{
                setIsJs(e.target.checked)
            }}
            />
            js
        </label>
        <br />
        <br />
      
    </div>
  )
}

export default MultiCheckbox
