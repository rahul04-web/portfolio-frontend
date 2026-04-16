import { Link, NavLink } from "react-router-dom";

export function Navbar(){
    return (<>
            
                <nav className="flex justify-between items-center p-4 bg-gray-800 sticky top-0">
                <NavLink className="text-xl font-bold" to="/">Rahul Bandu Gadhave</NavLink>
                <div >
                    <ul className="flex gap-6">
                    <li><NavLink to="/">Home</NavLink></li>
                    <li><NavLink to="/about">About</NavLink></li>
                    <li><NavLink to="/project">Project</NavLink></li>
                    <li><NavLink to="/contact">Contact</NavLink></li>
                </ul>
                </div>
                
            </nav>
            
    </>)
}