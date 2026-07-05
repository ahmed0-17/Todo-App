import React from 'react'
import themeContext from './themeContext'
function ThemeContextProvider({ children }) {
    let [theme, setTheme] = React.useState(()=>{
        return localStorage.getItem("theme") || "light"
    })

  React.useEffect(()=>{
    localStorage.setItem("theme", theme)
  }, [theme])
  return (
    <themeContext.Provider value={{ theme, setTheme }}>
      {children}
    </themeContext.Provider>
  )
}

export default ThemeContextProvider
