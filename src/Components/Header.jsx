
import "./Header.css"
import logo from "../assets/pubnub_logo.png"
import search from "../assets/search (1).png"

const Header = () => {
  return (
    <div className='top_head'>
    <div className='header'>
      <div className="head">
        <button className='btn'>NEW: PUBNUB MCP SERVER</button>
        <a href="#">Creating Real-Time with AI Agents is now Easier & more Reliable</a>
      </div>
      <div className="log">
        <a href="#">SUPPORT</a>
        <a href="#">LOGIN</a>
      </div>
    </div>
    <div className='low_head'>
        <div className="inner">
            <img className='logo' src={logo} alt="" />
            <a href="">Platform</a>
            <a href="">Solutions</a>
            <a href="">Pricing</a>
            <a href="">Developer</a>
            <a href="">Resources</a>
        </div>
        <div className="head_icons">
            <img src={search} alt="" />
            <button className='btn1'>Contact Sales</button>
            <button className='btn2'>Try for free</button>
        </div>
    </div>
    </div>
  )
}

export default Header
