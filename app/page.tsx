import Navbar from './components/Navbar';
import Counter from './components/Counter';
import KarnatakaMap from './components/KarnatakaMap';
import HelpForm from './components/HelpForm';
import FeedbackForm from './components/FeedbackForm';
import DonateSection from './components/DonateSection';

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen" style={{ paddingTop: '80px' }}>
        {/* Hero Section */}
        <section id="home" className="hero-section section" style={{
        background: 'var(--gradient-hero)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <div style={{ textAlign: 'center', maxWidth: '900px', margin: '0 auto' }}>
            <h1 className="animate-fade-in-up" style={{ 
              color: 'white', 
              marginBottom: '1rem',
              animationDelay: '0.1s',
              opacity: 0,
              animationFillMode: 'forwards'
            }}>
              Every Bottle Makes a Difference
            </h1>
            <p className="animate-fade-in-up" style={{ 
              fontSize: '1.25rem', 
              color: 'rgba(255, 255, 255, 0.95)',
              marginBottom: '3rem',
              animationDelay: '0.3s',
              opacity: 0,
              animationFillMode: 'forwards'
            }}>
              Supporting pregnant women across India, one bottle at a time
            </p>
            
            <div className="animate-scale-in" style={{
              animationDelay: '0.5s',
              opacity: 0,
              animationFillMode: 'forwards'
            }}>
              <div className="glass" style={{
                padding: '3rem 2rem',
                borderRadius: '2rem',
                textAlign: 'center',
                maxWidth: '500px',
                margin: '0 auto',
              }}>
                <p style={{ 
                  fontSize: '1.125rem', 
                  color: 'rgba(255, 255, 255, 0.9)',
                  marginBottom: '1rem',
                  fontWeight: 500
                }}>
                  Water Bottles Sold
                </p>
                <div style={{ 
                  fontSize: 'clamp(3rem, 8vw, 5rem)', 
                  fontWeight: 900,
                  color: 'white',
                  textShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
                }}>
                  <Counter target={125847} suffix="+" />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-10%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none'
        }} className="animate-float" />
      </section>

      {/* Mission Section */}
      <section id="mission" className="section" style={{ background: 'var(--background)' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2 className="animate-fade-in-up" style={{ 
              marginBottom: '2rem',
              color: 'var(--foreground)'
            }}>
              Our Mission
            </h2>
            <div className="card animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <p style={{ 
                fontSize: '1.125rem', 
                lineHeight: 1.8,
                color: 'var(--text-secondary)',
                marginBottom: '1.5rem'
              }}>
                We believe every pregnant woman deserves access to quality healthcare. 
                Through the profits from our water bottle sales, we provide <strong style={{ color: 'var(--primary)' }}>free medical kits</strong> and 
                <strong style={{ color: 'var(--primary)' }}> doctor consultations</strong> to expectant mothers across India.
              </p>
              <p style={{ 
                fontSize: '1.125rem', 
                lineHeight: 1.8,
                color: 'var(--text-secondary)'
              }}>
                Every bottle you purchase directly contributes to the health and well-being of 
                mothers and their babies. Together, we&apos;re making a real difference in our community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="section" style={{ background: 'var(--background-secondary)' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2 className="animate-fade-in-up" style={{ 
              marginBottom: '2rem',
              color: 'var(--foreground)'
            }}>
              Our Impact
            </h2>
            <div className="card animate-scale-in" style={{ 
              animationDelay: '0.2s',
              background: 'linear-gradient(135deg, #ffffff 0%, #f0fdfa 100%)',
              border: '2px solid var(--primary-light)'
            }}>
              <p style={{ 
                fontSize: '1.125rem', 
                color: 'var(--text-secondary)',
                marginBottom: '1.5rem',
                fontWeight: 500
              }}>
                Pregnant Women Helped
              </p>
              <div style={{ 
                fontSize: 'clamp(3rem, 8vw, 5rem)', 
                fontWeight: 900,
              }} className="gradient-text">
                <Counter target={3542} suffix="+" />
              </div>
              <p style={{ 
                fontSize: '1rem', 
                color: 'var(--text-muted)',
                marginTop: '1rem'
              }}>
                Medical kits delivered • Doctor consultations provided
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Donate Section */}
      <section id="donate" className="section" style={{ 
        background: 'linear-gradient(180deg, var(--background-secondary) 0%, var(--background) 100%)'
      }}>
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
            <h2 className="animate-fade-in-up" style={{ 
              marginBottom: '1rem',
              color: 'var(--foreground)'
            }}>
              Make a Difference Today
            </h2>
            <p className="animate-fade-in-up" style={{ 
              fontSize: '1.125rem',
              color: 'var(--text-secondary)',
              marginBottom: '3rem',
              animationDelay: '0.2s'
            }}>
              Your donation directly supports pregnant women in need
            </p>
            <div className="card animate-scale-in" style={{ 
              animationDelay: '0.4s'
            }}>
              <DonateSection />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section id="service-area" className="section" style={{ background: 'var(--background)' }}>
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
            <h2 className="animate-fade-in-up" style={{ 
              marginBottom: '1rem',
              color: 'var(--foreground)'
            }}>
              Where We Serve
            </h2>
            <p className="animate-fade-in-up" style={{ 
              fontSize: '1.125rem',
              color: 'var(--text-secondary)',
              marginBottom: '3rem',
              animationDelay: '0.2s'
            }}>
              Providing services across all of India
            </p>
            <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <KarnatakaMap />
            </div>
          </div>
        </div>
      </section>

      {/* Help Form Section */}
      <section id="help" className="section" style={{ 
        background: 'linear-gradient(180deg, var(--background) 0%, var(--background-secondary) 100%)'
      }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2 className="animate-fade-in-up" style={{ 
              marginBottom: '1rem',
              color: 'var(--foreground)'
            }}>
              Need Help?
            </h2>
            <p className="animate-fade-in-up" style={{ 
              fontSize: '1.125rem',
              color: 'var(--text-secondary)',
              marginBottom: '3rem',
              animationDelay: '0.2s'
            }}>
              If you&apos;re a pregnant woman in India and need medical assistance, 
              we&apos;re here to help. Fill out the form below and our team will reach out to you.
            </p>
            <div className="card animate-fade-in-up" style={{ 
              animationDelay: '0.4s',
              textAlign: 'left'
            }}>
              <HelpForm />
            </div>
          </div>
        </div>
      </section>

      {/* Feedback Section */}
      <section id="feedback" className="section" style={{ 
        background: 'var(--background)'
      }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2 className="animate-fade-in-up" style={{ 
              marginBottom: '1rem',
              color: 'var(--foreground)'
            }}>
              We Value Your Feedback
            </h2>
            <p className="animate-fade-in-up" style={{ 
              fontSize: '1.125rem',
              color: 'var(--text-secondary)',
              marginBottom: '3rem',
              animationDelay: '0.2s'
            }}>
              Your thoughts and suggestions help us improve our services and reach more people in need.
            </p>
            <div className="card animate-fade-in-up" style={{ 
              animationDelay: '0.4s',
              textAlign: 'left'
            }}>
              <FeedbackForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        background: 'var(--foreground)',
        color: 'white',
        padding: '3rem 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <p style={{ fontSize: '1rem', opacity: 0.9 }}>
            © 2025 Water for Life Initiative. Making a difference, one bottle at a time.
          </p>
          <p style={{ fontSize: '0.875rem', opacity: 0.7, marginTop: '0.5rem' }}>
            Serving pregnant women across India with free medical support
          </p>
        </div>
      </footer>
      </div>
    </>
  );
}

