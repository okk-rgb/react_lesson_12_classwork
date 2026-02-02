import './Banner.css'
import Bimg from '../../assets/Banner.png'
import { Link } from 'react-router-dom'

const Banner = () => {
  return (
    <div className='container'>
      <div className="b_wrapper">
      <div className="img">
        <img src={Bimg} alt="" />
      </div>
      <div className="text">
        <h2>Get Fit & Handsome</h2>
        <button className='b_button1'>Explore</button>
        <button className='b_button2'>190$</button>


        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the</p>

        <ul>
          <li>
            <Link to={'/'}>FACEBOOK</Link>
          </li>
          <li>
            <Link to={'/'}>INSTAGRAM</Link>
          </li>
          <li>
            <Link to={'/'}>YOUTUBE</Link>
          </li>
          <li>
            <Link to={'/'}>MORE</Link>
          </li>
        </ul>
      </div>
      </div>
    </div>
  )
}

export default Banner
