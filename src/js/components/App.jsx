import React from "react";
import Navbar from "./Navbar";
import Card from "./Card";
import Footer from "./Footer";
import Jumbotron from "./Jumbrotron";

const App = () => {
  const cards = [
    {
      title: "Coche Clásico",
      description: "Un modelo vintage espectacular.",
      imageUrl: "https://images.unsplash.com/photo-1593009810647-e2c65736755f?w=500"
    },
    {
      title: "Montañas",
      description: "Aire puro y paisajes increíbles.",
      imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500"
    },
    {
      title: "Ciudad",
      description: "Luces y rascacielos en la noche.",
      imageUrl: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=500"
    },
    {
      title: "Tecnología",
      description: "Lo último en gadgets y software.",
      imageUrl: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=500"
    }
  ];

  return (
    <div>
      <Navbar />
      <div className="container">
        <Jumbotron /> 
        
        <div className="row">
          {cards.map((item, index) => {
            return (
              <Card 
                key={index}
                title={item.title} 
                description={item.description} 
                imageUrl={item.imageUrl} 
              />
            );
          })}
        </div>
        
      </div>
      <Footer />
    </div>
  );
}

export default App;