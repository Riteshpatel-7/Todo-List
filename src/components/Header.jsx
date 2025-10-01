import useLocalStorage from "../hooks/useLocalStorage"
import moon from "/assets/icon-moon.svg"
import sun from "/assets/icon-sun.svg"

export default function Header({theme, setTheme}) {

  return (
    <div className="flex justify-between items-center w-full bg-transparent mb-12">
        <div className="text-4xl font-bold text-[hsl(0,0%,98%)] tracking-[0.6rem]">TODO</div>
        <img onClick={()=>setTheme((prev)=> prev === 'light'? 'dark' : 'light')} src={theme === 'light'? moon : sun} alt="" />
    </div>
  )
}