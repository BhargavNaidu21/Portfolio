import { useNavigate } from 'react-router-dom';

function Hero() {
  const navigate = useNavigate();

  return (
    <div className="hero">
      <h1>Name: BHARGAV NAIDU</h1>
      <p>I am a passionate developer and designer.</p>

      <button onClick={() => navigate('/contact')}>
        Contact
      </button>
    </div>
  );
}

export default Hero;
