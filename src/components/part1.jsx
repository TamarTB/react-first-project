import React from "react";

function Item1() {
    return (
        <>
            <h1>רשימת פריטים</h1>
            <ul>
                <li>
                    <input type="checkbox" id="one"/>
                    <label for="one">אחת</label>
                </li>
                <li>
                    <input type="checkbox" id="two"/>
                    <label for="two">שתיים</label>
                </li>
                <li>
                    <input type="checkbox" id="three"/>
                    <label for="three">שלוש</label>
                </li>
            </ul>
        </>
    );
}

export default Item1;