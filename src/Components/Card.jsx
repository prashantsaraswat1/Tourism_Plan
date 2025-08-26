import { useState } from "react";


function Card({id, image, info, price, name, removeTour}) {

    // Props received: {id, image, info, price, name, removeTour}
    
    const [readmore, setReadmore] = useState(false)

    // readmore controls whether full info or short info is shown.

    // Initially, it is false (only show short description).

    const description = readmore ? info : `${info.substring(0, 200)}....`

    // If readmore is true, show the full info.

    // Otherwise, show only first 200 characters followed by dots (....).

    function readmoreHandler() {
        setReadmore(!readmore);
    }

    // When you click Read More or Show Less, toggle readmore between true/false.

    return(

        <div className="card">

            <img src={image} className="image"></img>

            <div className="tour-info">

                <div className="tour-details">

                    <h4 className="tour-price">{price}</h4>

                    <h4 className="tour-name">{name}</h4>
                </div>

                <div className="description">

                    {description}

                    <span className="read-more" onClick={readmoreHandler}>

                        {readmore ? `Show Less` : `Read more`}

                    </span>

                </div>

            </div>

            <button className="btn-red" onClick={ () => removeTour(id)}>Not Interested</button>

            {/* When clicked, it tells the parent (App.js) to remove the tour by id. */}

        </div>
    );
}

export default Card;