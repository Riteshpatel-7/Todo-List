import { useEffect, useState } from 'react'
import lightDesktopImage from '/assets/bg-desktop-light.jpg'
import lightMobileImage from '/assets/bg-mobile-light.jpg'
import darkDesktopImage from '/assets/bg-desktop-dark.jpg'
import darkMobileImage from '/assets/bg-mobile-dark.jpg'
import Header from './components/Header'
import Input from './components/Input'
import useLocalStorage from './hooks/useLocalStorage'
import List from './components/List'


function App() {

  const [todoList, setTodoList] = useLocalStorage('todos',[])
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const [mobileBg, setMobileBg] = useState(lightMobileImage)
  const [desktopBg, setDesktopBg] = useState(lightDesktopImage )

  useEffect(()=>{
    setMobileBg(theme == 'light' ? lightMobileImage : darkMobileImage)
setDesktopBg(theme == 'light' ? lightDesktopImage : darkDesktopImage)
  },[theme])
  
  document.documentElement.setAttribute("data-theme",theme);
  return (
    <div id="container" className='w-full  flex justify-center items-start relative top-20 xl:top-32 2xl:top-48'>
      <img src={mobileBg} alt="" className='fixed w-full lg:hidden top-0 left-0 '/>
      <img src={desktopBg} alt="" className='fixed w-full hidden top-0 left-0 lg:block'/>
      <main className='w-[90%] max-w-[600px] relative' >
        <Header setTheme={setTheme} theme={theme} />
        <Input setTodoList={setTodoList} />
        <List todoList={todoList} setTodoList={setTodoList} />
      </main>
    </div>
  )
}

export default App
