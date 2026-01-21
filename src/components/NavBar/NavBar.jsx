
import { useEffect, useRef, useState } from "react";
import SearchBar from "./SearchBar";
import { Home, ShoppingCart, UserRound } from 'lucide-react';
import { NavLink, Link } from "react-router-dom"
import { useShoppingCart } from "../Context/ShoppingCartContext";


export default function NavBar() {
    const [open, setOpen] = useState(false)
    const [hover, sethover] = useState(false)
    const [focus, setFocus] = useState(false)
    const [infoOpen, setInfoOpen] = useState(false)
    const panelRef = useRef()
    const { name,cartQunatity } = useShoppingCart()


    useEffect(() => {
        const mediaQuery = window.matchMedia("(min-width: 640px)")

        function handleSize(e) {
            if (e.matches) {
                setOpen(false)
            }
        }

        mediaQuery.addEventListener("change", handleSize)

        return () => mediaQuery.removeEventListener("change", handleSize)

    }, [])

    useEffect(() => {
        function handleClickOutside(event) {
            if (panelRef.current && !panelRef.current.contains(event.target)) {
                setInfoOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);



    return (
        <div className="sticky top-0 z-50 bg-white shadow-md">
            <nav className=" w-full h-15 px-4 md:h-16 md:px-8 flex items-center justify-betweenbg-white">
                <div className="flex w-full items-center gap-2 lg:gap-8">
                    <div>
                        Logo
                    </div>
                    <SearchBar open={open} setOpen={setOpen} />
                </div>
                <div className={`${open && 'hidden'} shrink-0`}>
                    <ul className="flex gap-5 items-center">
                        <li>
                            <NavLink to="/"
                                style={({ isActive }) => {
                                    return isActive ? { backgroundColor: '#075985', color: 'white' } : { backgroundColor: '#f6f8fd' }
                                }}
                                className="w-9.5 h-9.5 flex justify-center items-center
                                text-neutral-600 hover:text-sky-800 rounded-full">
                                <Home className="h-5 w-5" />
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/cart"
                                style={({ isActive }) => {
                                    return isActive ? { backgroundColor: '#075985', color: 'white' } : { backgroundColor: '#f6f8fd' }
                                }}
                                className="relative w-9.5 h-9.5 flex justify-center items-center
                                text-neutral-600 hover:text-sky-800 rounded-full">
                                <span className={`${cartQunatity === 0 ? 'hidden' : 'absolute'} -top-2 -right-2 h-6 w-6 flex justify-center items-center
                                text-xs text-white font-semibold bg-sky-600 rounded-full`}>{cartQunatity}</span>
                                <ShoppingCart className="h-5 w-5" />
                            </NavLink>
                        </li>
                        <li>
                            {
                                !name ?
                                    <NavLink
                                        style={({ isActive }) => {
                                            return isActive ? { backgroundColor: '#075985', color: 'white' } : { backgroundColor: '#f6f8fd' }
                                        }}
                                        className="flex items-center gap-1.5 cursor-pointer
                                    text-neutral-600 hover:text-sky-800 rounded-full"
                                        to='/register'
                                        onMouseEnter={() => sethover(true)}
                                        onMouseLeave={() => sethover(false)}
                                        onFocus={() => setFocus(true)}
                                        onBlur={() => setFocus(false)}>
                                        <div
                                            className={`w-9.5 h-9.5 flex justify-center items-center text-neutral-600 bg-[#f6f8fd] ${hover && 'bg-sky-50'} ${focus && `text-sky-600`} rounded-full`}>
                                            <UserRound className="h-5 w-5" />
                                        </div>
                                        <div className="flex flex-col items-start pr-2">
                                            <p className={`text-xs ${hover && 'underline'}`}>Hello,</p>
                                            <span className={`text-xs font-semibold ${hover && 'underline'}`}>SignIn</span>
                                        </div>
                                    </NavLink> :
                                    <div ref={panelRef} className="relative">
                                        <button
                                            onClick={() => setInfoOpen(!infoOpen)}
                                            className="flex items-center gap-1.5 cursor-pointer bg-[#f6f8fd] hover:bg-[#f2f5fe]
                                        text-neutral-600 hover:text-sky-800 rounded-full"
                                            to='/register'
                                            onMouseEnter={() => sethover(true)}
                                            onMouseLeave={() => sethover(false)}
                                            onFocus={() => setFocus(true)}
                                            onBlur={() => setFocus(false)}>
                                            <div
                                                className={`w-9.5 h-9.5 flex justify-center items-center text-neutral-600 bg-[#f6f8fd] ${hover && 'bg-sky-50'} ${focus && `text-sky-600`} rounded-full`}>
                                                <UserRound className="h-5 w-5" />
                                            </div>
                                            <div className="flex flex-col items-start pr-2">
                                                <p className={`text-xs ${hover && 'underline'}`}>Hello,</p>
                                                <span className={`text-xs font-semibold ${hover && 'underline'}`}>{name}</span>
                                            </div>
                                        </button>
                                        <div
                                            className={`${infoOpen ? 'flex' : 'hidden'} absolute right-5 p-2 w-35 rounded-lg shadow-md bg-white flex-col`}>
                                            <h1>Hi {name}</h1>
                                            <Link
                                                to='/register'
                                                className="underline cursor-pointer text-xs text-blue-800 hover:text-blue-700">
                                                Change information</Link>
                                        </div>
                                    </div>


                            }

                        </li>
                    </ul>
                </div>
            </nav>
        </div>

    )
}