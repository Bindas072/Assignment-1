import {Link} from 'react-router-dom'
import { navLinks } from '../../assets/NavLink'
function Footer() {

  return (
   
    <footer className="bg-[#183B29] text-green-100">
      <div className="mx-auto max-w-7xl px-6 py-12 mt-4">
        
                    <ul className="space-y-4">
                      {navLinks.map((link) => (
                        <li key={link.name}>
                          <Link
                            to={link.path}
                            className="text-sm text-green-100/80 transition hover:pl-2 hover:text-green-300"
                          >
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
    </div>
    </footer>
  )
}

export default Footer