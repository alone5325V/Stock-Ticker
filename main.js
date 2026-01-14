import {getStockData} from './fakeStockAPI'

setInterval(function(){
    const stockData = getStockData()
    renderStockTicker(stockData)
}, 1500)

let prevPrice = null

function renderStockTicker(stockData){
    const stockDisplayName = document.querySelector('#name-el') 
    const stockDisplaySymbol = document.querySelector('#symbol-el')
    const stockDisplayPrice = document.querySelector('#price-el')
    const stockDisplayPriceIcon = document.querySelector('#price-icon-el')
    const stockDisplayTime = document.querySelector('#time-el')

    const {name, sym, price, time} = stockData

    const priceDirectionIcon = price > prevPrice ? '🔻' : price < prevPrice ? '🟩' : '🩶'
    stockDisplayPriceIcon.textContent = `${priceDirectionIcon}`

    stockDisplayName.textContent = `Name: ${name}`
    stockDisplayPrice.textContent = `Price: ${price}`
    stockDisplaySymbol.textContent = `Symbol: ${sym}`
    stockDisplayTime.textContent = `Time: ${time}`

    prevPrice = price
}