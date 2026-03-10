"use client"

import {  useEffect } from "react"
import AOS from "aos"
import Navbar from "./component/navbar"
import Body from "./component/body/body"



const Home = () => {

useEffect(() => {
AOS.init({
duration:1000,
once:true
})
}, [])

return (
<>
<Navbar/>
<Body/>

</>

)

}
export default Home