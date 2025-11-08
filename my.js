const quotes = [
  { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { quote: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { quote: "Dream big. Work hard. Stay humble.", author: "Unknown" },
  { quote: "The secret to getting ahead is getting started.", author: "Mark Twain" },
  { quote: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" }
];

const random = document.getElementById("rand");
const myQuotes = document.getElementById("quote");
const title = document.getElementById("title");
const q2 = document.getElementById("quote2");
const q3 = document.getElementById("quote3");

random.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const selected = quotes[randomIndex];

  // Set quote and author text
  myQuotes.textContent = `"${selected.quote}"`;
  title.textContent = selected.author;

  // Check for specific author
  if (selected.author === "Albert Einstein") {
    q2.textContent = "Smart";
    q3.textContent = "Genius";
  } else if (selected.author === "Wayne Gretzky") {
    q2.textContent = "Athletic";
    q3.textContent = "Physical";
  } else if (selected.author === "Theodore Roosevelt") {
    q2.textContent = "Believe";
    q3.textContent = "Trust";
  } else if (selected.author === "Mark Twain") {
    q2.textContent = "Books";
    q3.textContent = "Words";
  
  } else if (selected.author === "Unknown") {
    q2.style.backgroundColor = "#20293A";
    q3.style.backgroundColor = "#20293A";
    
  }
    
  
    
    
  
});
