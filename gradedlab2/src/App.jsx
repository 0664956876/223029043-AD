import React from 'react';
import './App.css';
import ProfileCard from './ProfileCard.jsx';
import neyo from './neyo.jpg';
import andani from './andani.jpg'; 

function App() {
  return (
    <div className="App">
      <h1>Meet the Team</h1>
      <div className="card-container">
        <ProfileCard 
          name="Andani Mnamateli" 
          title="Frontend Developer" 
          image={andani} 
          bio="Dedicated to crafting intuitive and visually engaging user interfaces that enhance digital experiences."

        />
        <ProfileCard 
          name="Thabo Molefe" 
          title="Backend Developer" 
          image={neyo}
          bio="Focused on creating efficient, secure, and scalable backend systems that power modern web applications."

        />
      </div>
    </div>
  );
}

export default App;


