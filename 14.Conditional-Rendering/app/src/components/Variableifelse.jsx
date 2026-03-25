// State coming from API:

// const status = "loggedIn"; // loading | loggedOut | loggedIn | admin


const Variableifelse = ({status}) => {

  let content;

  if(status === "loading"){
    content = <p>Loading...</p>
  }else if(status === "loggedOut"){
    content = <Login />
  }else if(status === "loggedIn"){
    content = <UserHome />
  }else if(status === "admin"){
    content = <AdminPanel />
  }else{
    content = <p>something went wrong..</p>
  }

  return (
    <div>
      {content}
    </div>
  )
}

export default Variableifelse
