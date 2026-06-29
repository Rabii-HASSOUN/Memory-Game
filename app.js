let myCards = [
    {
        name: 'elephant',
        image: 'images/elephant.jpg'
    },
    {
        name: 'giraffe',
        image: 'images/giraffe.jpg'
    },
    {
        name: 'gorilla',
        image: 'images/gorilla.jpg'
    },
    {
        name: 'lion',
        image: 'images/lion.jpg'
    },
    {
        name: 'monkey',
        image: 'images/monkey.jpg'
    },
    {
        name: 'panda',
        image: 'images/panda.jpg'
    },
    {
        name: 'rhinoceros',
        image: 'images/rhinoceros.jpg'
    },
    {
        name: 'white-tiger',
        image: 'images/white-tiger.jpg'
    }, {
        name: 'elephant',
        image: 'images/elephant.jpg'
    },
    {
        name: 'giraffe',
        image: 'images/giraffe.jpg'
    },
    {
        name: 'gorilla',
        image: 'images/gorilla.jpg'
    },
    {
        name: 'lion',
        image: 'images/lion.jpg'
    },
    {
        name: 'monkey',
        image: 'images/monkey.jpg'
    },
    {
        name: 'panda',
        image: 'images/panda.jpg'
    },
    {
        name: 'rhinoceros',
        image: 'images/rhinoceros.jpg'
    },
    {
        name: 'white-tiger',
        image: 'images/white-tiger.jpg'
    }
]

myCards.sort(() => 0.5 - Math.random())

const gridDisplay = document.querySelector('#grid') // # => means that we're looking for an id 
let chsncrds_ids_nms = []
const scoreDisplay = document.getElementById('result')
let scoreCounter = 0
scoreDisplay.innerHTML = scoreCounter

function cardBord() {
    for (let i = 0; i < myCards.length; i++) {
        const card = document.createElement('img')
        card.setAttribute('src', 'images/back.jpg')
        card.setAttribute('data-id', i)
        card.addEventListener('click', flipCard)
        gridDisplay.appendChild(card)
    }
}

cardBord()

function verifyCard() {
    const cards = document.querySelectorAll("img")
    console.log(cards)
    if (chsncrds_ids_nms[0][1] !== chsncrds_ids_nms[1][1]) {
        alert("It's Not a Match")
        if (scoreCounter >= 5) {
            scoreCounter -= 5
        } else {
            scoreCounter = 0
        }
        cards[chsncrds_ids_nms[0][0]].setAttribute("src", "images/back.jpg")
        cards[chsncrds_ids_nms[1][0]].setAttribute("src", "images/back.jpg")
        scoreDisplay.innerHTML = scoreCounter
    } else if (chsncrds_ids_nms[0][0] === chsncrds_ids_nms[1][0]) {
        alert("You Clicked The Same Card")
        cards[chsncrds_ids_nms[0][0]].setAttribute("src", "images/back.jpg")
        cards[chsncrds_ids_nms[1][0]].setAttribute("src", "images/back.jpg")
        scoreDisplay.innerHTML = scoreCounter
    } else {
        alert("It's a Match")
        scoreCounter += 20
        cards[chsncrds_ids_nms[0][0]].setAttribute("src", "images/white.jpg")
        cards[chsncrds_ids_nms[1][0]].setAttribute("src", "images/white.jpg")
        cards[chsncrds_ids_nms[0][0]].removeEventListener("click", flipCard)
        cards[chsncrds_ids_nms[1][0]].removeEventListener("click", flipCard)
        scoreDisplay.innerHTML = scoreCounter
    }
    chsncrds_ids_nms = []
}

function flipCard() {
    const cardId = this.getAttribute('data-id')
    console.log('clicked ', cardId)
    const clickedCard = [cardId, myCards[cardId].name]
    chsncrds_ids_nms.push(clickedCard)
    console.log(clickedCard)

    this.setAttribute('src', myCards[cardId].image)
    console.log(chsncrds_ids_nms)
    if (chsncrds_ids_nms.length === 2) {
        setTimeout(verifyCard, 500)
        /*
        NOTE:
            generally the programme is read line by line, however in here, with this function
            it wait some amount of time, while waiting it moves on, reading the next lines, there 
            was my problem!!!!
            That's why, it's better to have the rest of my code inside the function which in the 
            setTimeout function!!!!!!
        */
    }

}