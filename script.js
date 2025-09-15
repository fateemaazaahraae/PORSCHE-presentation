const carImage = document.getElementById("carImage");

const cars = [
  { color: "green", bg: "#5E644B", img: "img/green.png" },
  { color: "blue",  bg: "#4D8ABC", img: "img/blue.png" },
  { color: "pink",  bg: "#CF9197", img: "img/pink.png" },
  { color: "beige", bg: "#362825", img: "img/beige.png" }
];

let currentIndex = 0;

function changeCar(index, direction = 1) {
  // Move car out
  carImage.style.transform = `translateX(${direction * 100}%)`;
  carImage.style.opacity = 0;

  setTimeout(() => {
    // Change image
    carImage.src = cars[index].img;
    document.body.style.backgroundColor = cars[index].bg;
    updateSelectedCircle(cars[index].color);

    // Slide in from opposite side
    carImage.style.transition = "none"; // reset transition for instant move
    carImage.style.transform = `translateX(${-direction * 100}%)`;

    requestAnimationFrame(() => {
      // Animate back to center
      carImage.style.transition = "transform 0.6s ease, opacity 0.6s ease";
      carImage.style.transform = "translateX(0)";
      carImage.style.opacity = 1;
    });
  }, 300);
}

function updateSelectedCircle(color) {
    const circles = document.querySelectorAll(".circles .circle");
    circles.forEach(circle => {
        circle.classList.remove("selected"); // remove old selection
        if (circle.classList.contains(color)) {
            circle.classList.add("selected"); // add to the correct one
        }
    });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    currentIndex = (currentIndex + 1) % cars.length;
    changeCar(currentIndex, 1); // slide left
  }
  if (event.key === "ArrowLeft") {
    currentIndex = (currentIndex - 1 + cars.length) % cars.length;
    changeCar(currentIndex, -1); // slide right
  }
});
