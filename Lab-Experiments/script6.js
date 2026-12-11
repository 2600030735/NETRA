const loadBtn = document.getElementById("loadBtn");
const message = document.getElementById("message");
const container = document.getElementById("restaurants");

// Fetch restaurant details using async/await
async function loadRestaurants() {
  message.textContent = "";
  container.innerHTML = "";

  try {
    const data = [
  { name: "Spice Garden", category: "South Indian", location: "Vijayawada" },
  { name: "Food Palace",  category: "North Indian", location: "Hyderabad" },
  { name: "Pizza Corner", category: "Fast Food",    location: "Coimbatore" },
  { name: "Tasty Bites",  category: "Chinese",      location: "Chennai" },
  { name: "Green Leaf",   category: "Vegetarian",   location: "Madurai" }
];
const response = await fetch(
  "data:application/json," + encodeURIComponent(JSON.stringify(data))
);

    // fetch() does not throw on 404, so check the status
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }

    const restaurants = await response.json();
    displayRestaurants(restaurants);
  } catch (error) {
    message.textContent = `Unable to load restaurants: ${error.message}`;
    console.error(error);
  }
}

// Display the details using DOM manipulation
function displayRestaurants(restaurants) {
  restaurants.forEach((restaurant) => {
    const card = document.createElement("div");
    card.className = "card";

    const name = document.createElement("h3");
    name.textContent = restaurant.name;

    const category = document.createElement("p");
    category.textContent = `Category: ${restaurant.category}`;

    const location = document.createElement("p");
    location.textContent = `Location: ${restaurant.location}`;

    card.append(name, category, location);
    container.appendChild(card);
  });
}

// Load when the button is clicked
loadBtn.addEventListener("click", loadRestaurants);