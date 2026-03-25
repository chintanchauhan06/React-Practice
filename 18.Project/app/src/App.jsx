import data from './data.json'
import './App.css'

function App() {
  

  return (
    <>

    <div>

      {
        data.map((phoneDetails,index)=>{
          return(
            <div>

              {/* image */}

              <div>
                <img src={phoneDetails.image} alt="" />
              </div>

              {/* Details */}

              

            </div>
          )
        })
      }

    </div>
      
    </>
  )
}

export default App
