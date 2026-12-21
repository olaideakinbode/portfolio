import './Portfolio.css';
import project0Img from './imgs/project-0.png'
import project1Img from './imgs/project-1.jpeg'
import project1aImg from './imgs/project-1.png'
import project2Img from './imgs/project-2.png'
import project3Img from './imgs/project-3.png'
import Divider from './Divider';



export default function Projects() {
    return (
        <div>
            {/* Projects Section */}
                  <section className="projects-section" id="projects">
                    <span className="section-label">PORTFOLIO</span>
                    <h2 className="section-title">Projects I've Built</h2>
                    <p className="section-subtitle">Alongside this <strong>React</strong>-built portfolio, <a href="https://github.com/olaideakinbode" style={{ color: '#80ace5', fontWeight: 600}}>explore</a> a few more applications I have built and shipped from the ground up.</p>
            
                    <div className="projects-grid">
                      {/* Project 1 */}
                      <div className="project-card">
                        <div className="project-image">
                          <img src={project0Img} alt="VoiceOps Mockup" />
                        </div>
                        <div className="project-info">
                          <h3>Arewa1.com</h3>
                          <p> Created a full-stack e-commerce platform built with the <strong>MERN stack</strong> (MongoDB, Express.js, React.js, Node.js). Features user/admin authentication, complete <strong>CRUD</strong> product management, and a dynamic shopping cart. </p>
                          <div className="project-actions">
                            <a href="https://github.com/olaideakinbode/arewa1.com" target="_blank" className="btn-outline">Source Code</a>
                            <a href="https://arewa1-com.vercel.app/" target="_blank" className="btn-primary-sm">See Live Website →</a>
                          </div>
                        </div>
                      </div>
            
                      {/* Project 2 */}
                      <div className="project-card">
                        <div className="project-image">
                          <img src={project1Img} alt="Boundary Desktop" />
                        </div>
                        <div className="project-info">
                          <h3>React Task Manager</h3>
                          <p>Created a task management application built with <strong>React</strong>, created to establish core component architecture and state management fundamentals. Features dynamic task creation, completion status toggles, and item removal.</p>
                          <div className="project-actions">
                            <a href="#" className="btn-outline">Source Code</a>
                            <a href="#" className="btn-primary-sm">Demo →</a>
                          </div>
                        </div>
                      </div>

                     <Divider text=" SELECTED PRODUCT EXPERIENCE" />

                      {/* Project 3 */}
                      <div className="project-card">
                        <div className="project-image">
                          <img src={project3Img} alt="boundary-mobile" />
                        </div>
                        <div className="project-info">
                          <h3>Boundary Redesign</h3>
                          <p>Redesigned a mobile expense-compliance experience that simplifies reimbursements, expense tracking, and real-time compliance visibility.</p>
                          <div className="project-actions">
                            <a
                              href="/projects/boundary"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-outline"
                              >Explore Case Study</a>
                            <a
                              href="https://figma.com/proto/5b9Mb6OIhwOrMXiGlbf7O8/Boundary?node-id=365-636&p=f&t=jESM9AfnPVgkwup0-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=423%3A1230"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-primary-sm"
                            >See Live Prototype →</a>
                          </div>
                        </div>
                      </div>
            
                      {/* Project 4 */}
                   <div className="project-card">
                        <div className="project-image">
                          <img src={project1aImg} alt="VoiceOps Mockup" />
                        </div>
                        <div className="project-info">
                          <h3>VoiceOps</h3>
                          <p> Built an operational layer that helps teams monitor, intervene, and govern AI conversations in production.</p>
                          <div className="project-actions">

                           <a 
                           href="/projects/voiceops" 
                           className="btn-outline"
                           target="_blank"
                           rel="noopener noreferrer"
                           className="btn-outline"
                           >Explore Case Study</a>
                            <a 
                            href="https://github.com/olaideakinbode/voiceops" 
                           target="_blank"
                           rel="noopener noreferrer"
                           className="btn-primary-sm"
                            >Source Code →</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
            
        </div>
    )
}