import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const About = () => {
  return (
    <>
      <Navbar />
      <section className="section">
        <div className="w-layout-blockcontainer container w-container">
          <h2 className="heading-2 title">About Myself</h2>
          <div id="w-node-dab4e8a6-a92a-cb7b-7561-239f95bcb6eb-f98c608d" className="w-layout-layout quick-stack-8 wf-layout-layout">
            <div id="w-node-dab4e8a6-a92a-cb7b-7561-239f95bcb6ec-f98c608d" className="w-layout-cell">
              <div className="project-description">
                Daniel is a UI/UX Designer from Portland, Oregon.
                <br /><br />
                Before working as a designer, he spent several years in the social work field as a residential counselor working with at-risk youth ages 12-18, which taught him a great deal about the value of empathy and patience.
                <br /><br />
                In his free time, Daniel loves to go on adventures, usually in some combination of hiking, food, and music.
              </div>
            </div>
            <div id="w-node-dab4e8a6-a92a-cb7b-7561-239f95bcb6ed-f98c608d" className="w-layout-cell">
              <img src="/images/aboutme1.jpg" loading="lazy" sizes="(max-width: 479px) 92vw, (max-width: 767px) 90vw, (max-width: 991px) 92vw, (max-width: 1213px) 89vw, 1080px" srcSet="/images/aboutme1-p-500.jpg 500w, /images/aboutme1-p-800.jpg 800w, /images/aboutme1.jpg 1080w" alt="Daniel Tran Profile" className="image" />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default About;
