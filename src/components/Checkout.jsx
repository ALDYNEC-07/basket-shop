import React from "react";
import logo from "../assets/shopping-cart-solid.svg"

export const Checkout = ({products}) => {
    const filterProduct =  products.filter((product) => {
            return product.bought === true
    })
    return (
        <div className="checkout">
            <img src={logo} alt="" />
            <span className="counter">
                {filterProduct.length}
            </span>
        </div>
    )
}