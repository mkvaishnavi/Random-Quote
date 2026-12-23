const author = document.getElementById("author");
const quote = document.getElementById("quote");
const button = document.getElementById("randomBtn")

let quotes = []
fetch("https://dummyjson.com/quotes")
    .then(response => response.json())
    .then(data => {
        console.log(data);
        quotes=data.quotes;
        displayRandomQuote();
    })
    .catch(error => {
        console.log(error);
    });

function displayRandomQuote(){
    if(quotes.length === 0){
        return;
    }

    const randomNumber = Math.floor(Math.random()*quotes.length);
    const randomQuote = quotes[randomNumber];
    quote.textContent = randomQuote.quote;
    author.textContent = randomQuote.author;
    console.log("Quotes length:", quotes.length);
    console.log("Quotes array:", quotes);
}

button.addEventListener("click",function(){
    displayRandomQuote();
});