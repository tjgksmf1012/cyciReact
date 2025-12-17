import { useState } from "react"
import { useNavigate } from "react-router-dom"


export default function DarkMode() {

    const [Dark, setDark] = useState(false)

    return (
        <>
            <div className="com11-header">
                <input type="button" value="다크모드" onClick={()=>{
                    setDark(!Dark)
                }}/>
            </div>
            <div className={`com11-body ${Dark ? 'dark' : ''}`}>
                <h1>Hello World</h1>
            </div>
        </>
    )
}

