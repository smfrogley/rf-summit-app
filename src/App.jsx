
import personPort from './assets/person-portal.png'
import larrow from './assets/logic-arrow.png'
import computer from './assets/computer.png'
import plusCircle from './assets/plus-circle.png'
import Nav from './components/Nav'
import Eventdate from './components/Eventdate'
import InterSec from './components/InterSec'
import Card from './components/Card'

function App() {
  return (
    <div className='pageWrap displayFlex'>
      <Nav/>
      <div className="rightSide">
        <Eventdate />
        <div className="setupInfo">
          <h2>Event setup guide</h2>
          <p>See the available list of modules below. We suggest that you start with the attendee module.</p>
        </div>
        <div className="attendeeDesc displayFlex alignCenter gap24"><img src={personPort} alt="Red and Purple Person Icon" /> <h3>Attendee</h3></div>
        <div className="step">
          <p className='stepNum'><b>Step 1:</b> Base settings.</p>
          <div className="card fullWidth">
            <div className="interText displayFlex gap32">
              <InterSec title="General" description="Define Attendee types & attributes" />
              <InterSec title="Title" description="Description that explains the value goes here. Description that explains the value goes here." />
              <InterSec title="Title" description="Description that explains the value goes here. Description that explains the value goes here." />
            </div>
          </div>
        </div>
        <div className="step">
          <p className='stepNum'><b>Step 2:</b> Build registration workflows.</p>
          <div className="stepTwo displayGrid">
           <Card icon={larrow} alt="Right Arrow" title="Attendee Registration" description="Description that explains the value of this tool and how it can be used to accomplish your event goals."/>
           <Card icon={larrow} alt="Right Arrow" title="Attendee Registration" description="Start by creating a general registration workflow"/>
           <Card icon={larrow} alt="Right Arrow" title="Attendee Registration" description="Start by creating a general registration workflow"/>
            <div className="card textCenter block">
              <div className="displayFlex justCenter"><img src={plusCircle} alt="Plus sign with circle around it" /></div>
              <p>Add Registration Workflow</p>
            </div>
          </div>
        </div>
        <div className="step">
          <p className='stepNum'><b>Step 3:</b> Design post-registration experiences.</p>
          <div className="stepTwo displayGrid">
            <Card icon={computer} alt="Computer/Laptop" title="Attendee Portal" description="Manage the portal that attendees will see after they’ve register for your event."/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App