import colors from "../theme"


const Card = ({children}) => {
  return (
    <div 
    style={{backgroundColor: colors.cardbg,}}
    className="border-1 px-10 py-15 border-[#262626] rounded-xl">
        {children}

    </div>
  )
}

export default Card