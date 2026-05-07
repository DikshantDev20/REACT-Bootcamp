import './App.css'
// import UserProfile from './messy/UserProfile'
// import Counter from './02-control-uncontrol/components/Counter'
// import AutoFocusInput from './02-control-uncontrol/components/AutoFocusInput'
// import FeedbackForm from './02-control-uncontrol/components/messy-form/FeedbackForm'
// import ControlledFeedbackForm from './02-control-uncontrol/components/control/ControlledFeedbackForm'
// import CarTracker from './04-render-props-pattern/messy/CarTracker'
import MouseTracker from './04-render-props-pattern/with-pattern/MouseTracker'
function App() {

  return (
    <>
    {/* <UserProfile userId={1} /> */}
    {/* <Counter/> */}
    {/* <AutoFocusInput/> */}
    {/* <FeedbackForm/> */}
    {/* <ControlledFeedbackForm/> */}
    {/* <CarTracker/> */}
    <MouseTracker render={(position:any)=>(
      <>
      <p>
        The 🛻 car is at {position.x} {position.y}
      </p>
      </>
    )}/>
    </>
  )
}

export default App
