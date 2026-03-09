import React from "react";

const Jumbotron = () => {
  return (
    <div className="bg-light p-5 rounded-3 mb-4 mt-4 text-start">
      <div className="container-fluid py-5">
        <h1 className="display-5 fw-bold">A Warm Welcome!</h1>
        <p className="col-md-12 fs-4">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa, ipsam, eligendi, 
          in quo sunt possimus non incidunt odit vero aliquid similique quaerat nam nobis 
          illo aspernatur vitae fugiat numquam repellat.
        </p>
        <div className="card-footer bg-transparent border-top-0 pb-3">
          <a href="https://getbootstrap.com/docs/4.0/components/jumbotron/" className="btn btn-primary">Call to action!</a>
        </div>
      </div>
    </div>
  );
};

export default Jumbotron;