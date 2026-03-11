import React from "react";

const Card = (props) => { // Recibe props
    return (
        <div className="col-12 col-sm-6 col-lg-3 mb-4">
            <div className="card h-100 text-center">
              <div className="ratio ratio-4x3">
                <img src={props.imageUrl} className="card-img-top" alt="{props.title}" />
              </div>
                <div className="card-body">
                    <h5 className="card-title">{props.title}</h5>
                    <p className="card-text">{props.description}</p>
                </div>
                <div className="card-footer bg-transparent border-top-0 pb-3">
                    <a href="#" className="btn btn-primary">Find Out More!</a>
                </div>
            </div>
        </div>
    );
};

export default Card;