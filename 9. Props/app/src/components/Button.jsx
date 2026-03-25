const Button = ({children,func}) => {

  return(

    <button
      onClick={func}
      className="bg-black text-white px-4 py-2 rounded"
    >
      {children}
    </button>

  )

}

export default Button