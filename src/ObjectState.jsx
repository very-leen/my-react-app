import { useState } from "react";

// function ObjectState() {
//     const [car, setCar] = useState({
//         year: 2024,
//         make: "Ford",
//         model: "Mustang"
//     })

//     function handleYearChange(e) {
//         setCar(prevCar => ({ ...prevCar, year: e.target.value }))
//     }
//     function handleMakeChange(e) {
//         setCar(prevCar => ({ ...prevCar, make: e.target.value }))
//     }
//     function handleModelChange(e) {
//         setCar(prevCar => ({ ...prevCar, model: e.target.value }))
//     }
//     return (
//         <div>
//             <p>Your Favorite Car is: {car.year} {car.make} {car.model}</p>
//             <input type="number" value={car.year} onChange={handleYearChange} /><br />
//             <input type="text" value={car.make} onChange={handleMakeChange} /><br />
//             <input type="text" value={car.model} onChange={handleModelChange} />
//         </div>
//     )
// }
// export default ObjectState;


/////////// updating arrays \\\\\\\\\\\
// function ArrayState() {
//     const [food, setFood] = useState(["Apple", "Orange", "Pineapple"])
//     function handleAddFood(e) {
//         const newFood = document.getElementById("new-food").value
//         document.getElementById("new-food").value = "";

//         setFood(prevFood => [...prevFood, newFood])

//     }
//     function handleRemoveFood(index) {
//         setFood(food.filter((_, i) => i !== index));
//     }
//     return (
//         <div>
//             <h2>List of Food</h2>
//             <ul>
//                 {food.map((fruit, index) =>
//                     <li key={index}>{fruit} <button onClick={() => handleRemoveFood(index)}>Remove</button></li>)}
//             </ul>
//             <input id="new-food" type="text" placeholder="Enter Food name" />
//             <button onClick={handleAddFood}>Add Food</button>
//         </div>
//     )
// }

// export default ArrayState;

//////////// updating arrays with objects \\\\\\\\\\\

function ArrayWithObjects() {
    const [cars, setCars] = useState([]);
    const [carYear, setCarYear] = useState(new Date().getFullYear());
    const [carMake, setCarMake] = useState("");
    const [carModel, setCarModel] = useState("");

    function handleYearChange(e) {
        setCarYear(e.target.value)
    }
    function handleMakeChange(e) {
        setCarMake(e.target.value)
    }
    function handleModelChange(e) {
        setCarModel(e.target.value)
    }

    function handleAddCar() {
        const newCar = { year: carYear, make: carMake, model: carModel };
        setCars(prevCars => [...prevCars, newCar]);
        setCarYear(new Date().getFullYear());
        setCarMake("");
        setCarModel("");
    }
    function handleRemoveCar(index) {
        setCars(cars.filter((_, i) => i !== index))
    }

    return (
        <div>
            <h2>List of cars</h2>
            <ul>
                {cars.map((car, index) => <li key={index}>{car.year} {car.make} {car.model} <button onClick={() => handleRemoveCar(index)}>Remove</button></li>)}
            </ul>
            <input type="number" value={carYear} onChange={handleYearChange} /><br />
            <input type="text" value={carMake} placeholder="Enter car make" onChange={handleMakeChange} /><br />
            <input type="text" value={carModel} placeholder="Enter car model" onChange={handleModelChange} /><br />
            <button onClick={handleAddCar}>Add Car</button>

        </div>
    )
}

export default ArrayWithObjects;