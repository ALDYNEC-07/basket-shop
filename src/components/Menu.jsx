import React from "react";

export const Menu = (props) => {
    const menu = ["ОДЕЖДА", "ДЕТЯМ", "КНИГИ", "КОМПЬЮТЕРЫ", "КОНТАКТЫ"];
    return (
        <div className="menu">
            <ul>
                {
                    menu.map(m => (
                        <li><a href="">{m}</a></li>
                    ))
                }
            </ul>
        </div>
    )
}