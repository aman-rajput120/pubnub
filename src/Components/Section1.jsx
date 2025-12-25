
import "./Section1.css"

const Section1 = () => {
  return (
    <div className='sect'>
      <div className="heading">
       <div className="heading1">
         <h1>The market leading platform for real-time interactive apps</h1>
        <dic className="dis">
            <p>The PubNub promise: real-time innovation</p>
        <p>Efficiently and effectively build, manage, and monetize engaging apps that captivate and </p>
        <p>delight users</p>
        </dic>
        <div className="bts">
            <button className='btn11'><a href="">Start Building</a></button>
            <button className='btn22'><a href="">Contact sales</a></button>
        </div>
       </div>
      </div>
      <div className="images">
        <div className="absolute" ></div>
            <img className="img1" src="https://www.pubnub.com/_next/static/media/e-commerce.9cb85a81.png" alt="" />
            <img className="img2"  src="https://www.pubnub.com/_next/static/media/healthcare.983824c0.png" alt="" />
            <img className="img3" src="https://www.pubnub.com/_next/static/media/live-events.da89afc2.png" alt="" />
            <img className="img4" src="https://www.pubnub.com/_next/static/media/emoji.44776ab0.png" alt="" />
      </div>
    </div>
  )
}

export default Section1
