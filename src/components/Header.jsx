import React from "react";
import { Logo } from "./Logo";
import { Menu } from "./Menu";
import { Checkout } from "./Checkout";

export const Header = ({products}) => {
    return (
        <header className="header">
        <Logo/>
        <Menu/>
        <Checkout products={products}/>
        <a href="" className="logout">Выход</a>
        </header>
    )
}