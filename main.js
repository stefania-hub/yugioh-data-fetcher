


const fetcher = new DataFetcher();

fetcher.getData().then(displayYug);


function displayYug(yugArray) {

    const container = document.getElementById("yug-card");
    container.innerHTML = '';

    for(const card of yugArray) {

        // const yugP = document.createElement('p')
        // yugP.appendChild(document.createTextNode(card.name));
        // container.appendChild(yugP);

        const imgCard = document.createElement("img");
        imgCard.src = card.card_images[0].image_url;
        container.appendChild(imgCard)

    }
}



const previousButton = document.getElementById("previous-btn");

previousButton.addEventListener("click", previousButtonClicked)

function previousButtonClicked() {
    fetcher.previousPage().then(displayYug);

}


const nextButton = document.getElementById("next-btn");

nextButton.addEventListener("click", nextButtonClicked)

function nextButtonClicked() {
    fetcher.nextPage().then(displayYug);
}



