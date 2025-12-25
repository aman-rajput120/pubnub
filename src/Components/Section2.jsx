import img1 from '../assets/download.svg'
import img2 from '../assets/download (1).svg'
import img3 from '../assets/download (2).svg'
import img4 from '../assets/download (3).svg'
import img5 from '../assets/download (4).svg'
import img6 from '../assets/download (5).svg'
import img7 from '../assets/download (6).svg'
import img8 from '../assets/download (7).svg'
import img9 from '../assets/download (8).svg'
import img10 from '../assets/download (9).svg'
import img11 from '../assets/download (10).svg'
import img12 from '../assets/download (11).svg'
import img13 from '../assets/download (12).svg'
import arrow from '../assets/right-arrow.png'
import './Section2.css'

const Section2 = () => {
  return (
    <div className='top'>
      <div className='top1'>
       <div className="top11">
         <img src={img1} alt=""  />
        <img src={img2} alt="" />
        <img src={img3} alt="" />
        <img src={img4} alt="" />
        <img src={img5} alt="" />
        <img src={img6} alt="" />
        <img src={img7} alt="" />
        <img src={img8} alt="" />
        <img src={img9} alt="" />
        <img src={img10} alt="" />
        <img src={img11} alt="" />
        <img src={img11} alt="" />
        <img src={img12} alt="" />
        <img src={img13} alt="" />
       </div>
      </div>
      <div className="top2">
        <div className="top21">
          <h2>Unleash creativity</h2>
          <p>Focus on value creation leveraging real-time APIs, SDKs and software to accelerate development and management while retaining control and flexibility.</p>
          <p></p>
         <div className="ihf">
             <a href="">Read the Docs</a>
             <img src={arrow} alt="" className='arrowd' />
          </div>
        </div>
        <div className="top21">
          <h2>Scale infinitely</h2>
          <p>Scalable infrastructure that provides flexible options to reach millions of concurrent users and devices safely, securely, and with no additional fees.</p>
          <p></p>
         <div className="ihf">
             <a href="">Explore the platform</a>
             <img src={arrow} alt="" className='arrowd' />
          </div>
        </div>
        <div className="top21">
          <h2>Surpass your KPIs</h2>
          <p>Increase engagement and retention with real-time data analysis and automated decisioning for continuous optimization.</p>
          <div className="ihf">
             <a href="">Discover lluminate</a>
             <img src={arrow} alt="" className='arrowd' />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Section2
