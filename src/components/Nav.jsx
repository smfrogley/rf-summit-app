import rfLogo from '../assets/rainfocus-logo-32x32.png'
import sunMtnLogo from '../assets/sun-mtn-icon-32x32.png'
import './Nav.scss'

function Nav() {
  return (
     <nav className="leftSide">
        <div className="top">
          <div className="iconContain"><img className='icon32' src={rfLogo} alt="Rain Focus Logo" /></div>
          <div className="iconContain"><img className='icon32' src={sunMtnLogo} alt="Rain Focus Summit Logo" /></div>
        </div>
        <div className="loginName">
          <div className="loginIntials">FL</div>
        </div>
      </nav>
  )
}

export default Nav