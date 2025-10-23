import React from "react";

function Item3() {
    const texts = ['Hii', 'Are you still there?', 'Bye'];
    let counter = 0;
    function handleClick() {
        alert(texts[counter % 3]);
        counter++;
    }

    return (
        <>
            <h1>הודעות</h1>
            <button onClick={handleClick}>לחץ עלי</button>
        </>
    );
}

export default Item3;