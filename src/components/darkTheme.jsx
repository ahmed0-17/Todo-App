import React, { useContext } from 'react'
import { themeContext } from '../context/themeContext'
import { MdDarkMode, MdLightMode } from "react-icons/md";

export default function DarkTheme() {
    const { theme, setTheme } = useContext(themeContext)
    const themeChanger = () => setTheme(theme === 'light' ? 'dark' : 'light')

    return (
        <>
            <button  className=' border-none text-4xl transition hover:cursor-pointer hover:translate-y-1 transition-300'  onClick={themeChanger}>{theme === 'dark' ? <MdLightMode /> : <MdDarkMode />}</button>
        </>
    )
}