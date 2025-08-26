import Card from "./Card";

function Tours({tours, removeTour}) {

    // This component receives two props from App.js:

    // Inside the Tours component:

    // 1: You have a container div.

    // 2: You show a Title: "Tourism Plan".

    // 3: You loop through all the tours:

    return (

        <div className="container">

            <div>

                <h2 className="title">Tourism Plan</h2>

            </div>

            <div className="cards">

                {
                    tours.map((tour) => {
                        return <Card key={tour.id} {...tour} removeTour={removeTour}></Card>
                    })
                }
            </div>

            {/* For each tour:

            You render a Card component.

            You spread {...tour}, meaning you send all tour details (id, name, info, price, image) as props to Card.

            You also pass the removeTour function. */}

        </div>
    );

}

export default Tours;