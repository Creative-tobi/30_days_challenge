let food = document.querySelector(".food");
// let foodElement = food.innerHTML;

const agricProduce = [
  { name: "rice", period: "annual", season: "all", price: "50k" },
  
  { name: "mango", period: "annual", season: "all", price: "20k" },
  
  { name: "cocoa", period: "biennual", season: "all", price: "50k" },
  
  { name: "maize", period: "annual", season: "all", price: "50k" },
  
  { name: "cofee", period: "annual", season: "all", price: "50k" },
];

function produce() {
    const card = agricProduce.map(
      (item) => `
        <div class="container">
            <div class="pic"></div>
            <h2>${item.name}</h2>
            <p>${item.period}</p>
            <p>${item.season}</p>
            <p>${item.price}</p>
        </div>
        `,
    );

    let cardElement = card.join('')
    food.innerHTML = cardElement;
    console.log(cardElement);    
}

produce();
