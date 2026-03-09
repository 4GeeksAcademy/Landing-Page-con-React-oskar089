import React from "react";

const Card = () => {
    return (
        <div className="col-12 col-sm-6 col-lg-3 mb-4">
      <div className="card h-100 text-center">
        <div className="ratio ratio-1x1">
        <img className="h-100 object-fit-cover" 
        src="https://images.unsplash.com/photo-1593009810647-e2c65736755f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fGNvY2hlcyUyMGNsYXNpY29zfGVufDB8fDB8fHww"/>
        </div>
        <div className="card-body">
          <h5 className="card-title">Card title</h5>
          <p className="card-text">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.
          </p>
        </div>
        <div className="card-footer bg-transparent border-top-0 pb-3">
          <a href="https://images.unsplash.com/photo-1593009810647-e2c65736755f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fGNvY2hlcyUyMGNsYXNpY29zfGVufDB8fDB8fHww" className="btn btn-primary">Find Out More!</a>
        </div>
      </div>
    </div>
  );
};

export default Card;