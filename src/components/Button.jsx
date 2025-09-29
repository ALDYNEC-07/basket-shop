import React from "react";

export const Button = ({ id, bought, setBought }) => {

    
  return (
    <div className="card-button">
      <button 
      disabled={bought}
      onClick={() => setBought(id)} className="btn">
        {bought ? "Убрать из корзины" : "Добавить в корзину"}
      </button>
    </div>
  );
};
