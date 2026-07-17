import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const CMASAS = () => {
  return (
    <>
      <Navbar />
      <section className="section">
        <div className="w-layout-blockcontainer container w-container">
          <h1 className="heading-2 title">Christa McAuliffe Academy School of Arts and Sciences</h1>
          <h2 className="heading-2 secondary">Website Redesign</h2>
          <div className="w-layout-blockcontainer hero-container green w-container">
            <div id="w-node-_88ed7cd3-c8f3-4b19-4f5b-aada784dc2d8-d019db50" className="w-layout-layout wf-layout-layout">
              <div id="w-node-_376e4fbe-73b4-a48c-27d7-f96dfc7d79a8-d019db50" className="w-layout-cell cell">
                <img src="/images/lofiwireframe1.png" loading="lazy" sizes="(max-width: 479px) 92vw, (max-width: 767px) 67vw, (max-width: 991px) 69vw, 68vw" srcSet="/images/lofiwireframe1-p-500.png 500w, /images/lofiwireframe1-p-800.png 800w, /images/lofiwireframe1-p-1080.png 1080w, /images/lofiwireframe1.png 1200w" alt="High-fidelity wireframe of website" className="image seventy-five" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="w-layout-blockcontainer container w-container">
          <div id="w-node-bea734d4-543e-83e8-70f7-886b9eab494f-d019db50" className="w-layout-layout quick-stack-2 wf-layout-layout">
            <div id="w-node-bea734d4-543e-83e8-70f7-886b9eab4950-d019db50" className="w-layout-cell cell-2">
              <h2 className="project-heading-2">Overview</h2>
              <div className="project-description">This was a project that began with redesigning an online school's website to make it more appealing and easy to use. As it was my first professional project in the UX field, it was both exciting and challenging to tackle a project with such scope by myself, and I ended up learning a great deal.</div>
            </div>
            <div id="w-node-bea734d4-543e-83e8-70f7-886b9eab4951-d019db50" className="w-layout-cell">
              <div className="w-layout-blockcontainer highlight blue w-container">
                <div className="rich-text-block w-richtext">
                  <h4>Role</h4>
                  <p>Solo UX designer</p>
                  <h4>Deliverables</h4>
                  <p>Redesigned website, new ecommerce system</p>
                  <h4>Tools Used</h4>
                  <p>Figma, WordPress, WooCommerce</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Shortened for brevity */}
      <section className="section">
        <div className="w-layout-blockcontainer container w-container">
            <h2 className="project-heading-2">Brief</h2>
            <div className="project-description">Christa McAuliffe Academy School of Arts and Sciences (CMASAS) is an online K-12 private school focused on educating children all around the world at their own pace. This case study explores a redesign of their website to improve enrollment and the user experience.</div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default CMASAS;
