import { Outlet, NavLink } from "react-router-dom"
import HeroSection from "../components/HeroSection"
import Index from "./Article/Index"

export default function Layout() {
    return (
        <>
            <section>
                <HeroSection />
                <Index />
                <div id='shop' className="px-5 py-2 flex justify-end gap-4 bg-white">
                    <NavLink to='/'
                    style={({isActive}) => {
                        return isActive ? { backgroundColor: '#075985' ,color: 'white'} : { backgroundColor: '#f6f8fd'}
                    }}
                    className="px-4 py-1 rounded-lg font-semibold text-sm">
                        All
                    </NavLink>
                    <NavLink to={'/living room'}
                    style={({isActive}) => {
                        return isActive ? { backgroundColor: '#075985' ,color: 'white'} : { backgroundColor: '#f6f8fd'}
                    }}
                    className="px-4 py-1 rounded-lg font-semibold text-sm">
                        Living Room
                    </NavLink>
                    <NavLink to='/dinningroom' 
                    style={({isActive}) => {
                        return isActive ? { backgroundColor: '#075985' ,color: 'white'} : { backgroundColor: '#f6f8fd'}
                    }}
                    className="px-4 py-1 rounded-lg font-semibold text-sm">
                        Dinning Room
                    </NavLink>
                    <NavLink to='/bedroom' 
                    style={({isActive}) => {
                        return isActive ? { backgroundColor: '#075985' ,color: 'white'} : { backgroundColor: '#f6f8fd'}
                    }}
                    className="px-4 py-1 rounded-lg font-semibold text-sm">
                        Bed Room
                    </NavLink>
                    <NavLink to="/office" 
                    style={({isActive}) => {
                        return isActive ? { backgroundColor: '#075985' ,color: 'white'} : { backgroundColor: '#f6f8fd'}
                    }}
                    className="px-4 py-1 rounded-lg font-semibold text-sm">
                        Office
                    </NavLink>
                </div>
                <Outlet />
            </section>
        </>
        
    )
}