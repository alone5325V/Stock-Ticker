import { getStockData } from "./fakeStockAPI.js"
let ttime = [], i = 0

function renderStockTicker(dataFetcher){
    const data = dataFetcher()
    

    const stockDisplayName = document.querySelector('#name-el') 
    const stockDisplaySymbol = document.querySelector('#symbol-el')
    const stockDisplayPrice = document.querySelector('#price-el')
    const stockDisplayPriceIcon = document.querySelector('#price-icon-el')
    const stockDisplayTime = document.querySelector('#time-el')

    stockDisplayName.textContent = `Name: ${data.name}`
    stockDisplaySymbol.textContent = `Symbol: ${data.sym}`
    stockDisplayPrice.textContent = `Price: ${data.price}`
    stockDisplayTime.textContent = `Time: ${data.time}`
}

function priceIcon(){
    
}

renderStockTicker(getStockData)
/*
setInterval(() => {
    renderStockTicker(getStockData)
}, 1500)
*/
