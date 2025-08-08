import React from 'react'
import './App.css'
import Logo from './components/Logo'
// import Header from './components/Header'



//header
//logo
//navitems
//cart
//cards
//footer
//searchbar


const Header=()=>{
    return(
        <>
     <div className='header'>
     <Logo />
     </div>
    </>
    )
}
const AppLayout=()=>{
    return(
        <>
        <Header />
        
        </>
    )
}


export default AppLayout