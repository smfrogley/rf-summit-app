import largeMtnLogo from '../assets/sun-mtn-logo-95x95.png'

function Eventdate() {
    return (
    <div className="rightContain displayFlex spaceBetween flexStart">
        <div className="topEventName displayFlex">
            <div className="sLImgContain">
                <img className='summitLargeImg' src={largeMtnLogo} alt="Rain Focus Logo" />
            </div>
            <div className="eventDetails">
                <h1>RainFocus Summit</h1>
                <p>December 15th</p>
                <p>Lehi, Utah</p>
            </div>
        </div>
        <button className="editBtn">Edit event</button>
    </div>
    )
}

export default Eventdate