import React, { useState } from 'react'

const Practice = () => {

    const data = {

    India: ['delhi','mumbai','kolkata','bengaluru'],
    USA: ["New York", "Los Angeles", "Chicago"],
    Japan: ["Tokyo", "Osaka", "Kyoto"],
    Germany: ["Berlin", "Munich", "Hamburg"],

 }

 const [country,setCountry] = useState('')
 const [city,setCity] = useState('')

 const handleCountry = (e)=>{

    setCountry(e.target.value)
    setCity('')

 }

  return (
    <div>

        <select value={country} onChange={handleCountry}>

            <option value="">---select country---</option>
            {Object.keys(data).map(item=>{
                return(
                    <option value={item} key={item}>{item.toUpperCase()}</option>
                )
            })}

        </select>

        {country && (

            <select value={city} onChange={(e)=>setCity(e.target.value)}>

                <option value="">---select city---</option>

                {data[country].map(item=>{
                    return(
                        <option value={item} key={item}>{item.toUpperCase()}</option>
                    )
                })}

            </select>


        ) }
         <p>Country: {selectedCountry}, city: {selectedCity}</p>
      
    </div>
  )
}

export default Practice

const data = {
    India: ['delhi','mumbai','kolkata','bengaluru'],
    USA: ["New York", "Los Angeles", "Chicago"],
    Japan: ["Tokyo", "Osaka", "Kyoto"],
    Germany: ["Berlin", "Munich", "Hamburg"],
      }



