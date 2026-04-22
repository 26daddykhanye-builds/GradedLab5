//STUDENT NUMBER : 225044314
//array of cars
let cars = [
    {
        name: "Cabriolet",
        type: "Car",
        make: "Ford",
        img: "ford.jpg"
    },
    {
        name: "Vura",
        type: "Hatchback",
        make: "VW",
        img: "vw.jpg"
    },
    {
        name: "Gusheshe",
        type: "Sedan",
        make: "BMW",
        img: "bmw.jpg"
    },
    {
        name: "Fortuner",
        type: "SUV",
        make: "Toyota",
        img: "toyota.jpg"
    },
    {
        name: "X-Class",
        type: "Van",
        make: "Mercedes",
        img: "mercedes.jpg"
    },
    {
        name: "A4-RSI",
        type: "Wagon",
        make: "Audi",
        img: "audi.jpg"

    },
    {
        name: "1400",
        type: "Van",
        make: "Nissan",
        img: "nissan.jpg"
    },
    {
        name: "Go",
        type: "Sedan",
        make: "Datsun",
        img: "datsun.jpg"
    }


];
//dropdown list
const makes = ["Ford", "VW", "BMW", "Toyota", "Mercedes", "Audi"];
const makeList = document.getElementById("make-list");
makes.forEach(make => {
    const option = document.createElement("option");
    option.value = make;
    option.textContent = make;
    makeList.appendChild(option);
});

//randomiser

let currentCar = null;

function showRandomCar() {
    const randomIndex = Math.floor(Math.random() * cars.length);
    currentCar = cars[randomIndex];

    document.getElementById("car-name").textContent = currentCar.name;
    document.getElementById("car-type").textContent = currentCar.type;
    const carImg = document.getElementById("car-img");
    carImg.src = currentCar.img;
    carImg.classList.remove("hidden");
};
//this part is for guessing

let count = 0;
let totalCount = 0;

const guessBtn = document.getElementById("guess-btn");

guessBtn.addEventListener("click", () => {
    guessBtn.classList.add("disabled");

    const selectedMake = makeList.value;

    if (selectedMake === currentCar.make) {
        count++;
        document.getElementById("correct").textContent = count;
    }

    totalCount++;
    document.getElementById("total").textContent = totalCount;


    showRandomCar();
    guessBtn.classList.remove("disabled");
});

window.onload = () => {
  showRandomCar();
  guessBtn.classList.remove("disabled");
};