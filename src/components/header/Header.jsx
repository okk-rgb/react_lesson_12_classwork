import './Header.css'
import { Link } from 'react-router-dom' 
import Bimg from '../../assets/Banner.png'

const Header = () => {
  return (
    <div className='container'>
    <header >
      <Link className='logo' to={'/'}>TopFLEX</Link>

      <nav>
        <ul>
          <li>                 
            <Link className='link' to={'/item'}>Item</Link>
          </li>
          <li>
            <Link className='link' to={'/style'}>Style</Link>
          </li>
          <li>                 
            <Link className='link' to={'/store'}>Store</Link>
          </li>
          <li>                 
            <Link className='link' to={'/about'}>About</Link>                 
          </li>
        </ul>
      </nav>

      <button>Sign in</button>
      
    </header>
    </div>
  )
}

export default Header
