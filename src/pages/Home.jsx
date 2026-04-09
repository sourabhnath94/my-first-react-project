import { useState } from 'react';

const Home = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="page home">
      <h1>Welcome to My Profile</h1>
      <div className="bio-card">
        <p>Hello! I am Sourabh Nath . I am currently pursuing my B.Tech degree in Computer Science and Engineering at Dhemaji Engineering College. I am passionate about learning and developing web applications, learning new technologies and solving complex algorithmic problems.</p>
        <div className="counter-section">
          <h3>Interactive Counter</h3>
          <p>Value: <strong>{count}</strong></p>
          <button onClick={() => setCount(count + 1)}>Increase Count</button>
          <button onClick={() => setCount(count - 1)}>Decrease Count</button>
        </div>
      </div>
    </div>
  );
};
export default Home;