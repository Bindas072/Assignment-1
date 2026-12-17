import {NavLink} from 'react-router-dom'
import { navLinks as listitems } from '../../assets/NavLink' 
function Header() {

  return (
    <div>
      <header className="shadow-md sticky top-0 bg-white z-50">
                        <div className="sm:flex font-medium items-center gap-10 justify-center py-4 px-10 lg:px-20">
        
                            {listitems.map((item) => (
                                <NavLink
                                    key={item.name}
                                    to={item.path}
                                    className={({ isActive }) =>
                                        isActive
                                            ? "text-green-700"
                                            : "text-black hover:text-green-700"
                                    }
                                >
                                    {item.name}
                                </NavLink>
                            ))}
        
                        </div>
         </header>
    </div>
  )
}

export default Header
