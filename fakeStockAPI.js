export  function getStockData(){
    return {
        name: 'QtechAI',
        sym: 'QTA',
        price: (Math.random() * 100).toFixed(2),
        time: giveTime()
    }
}

function giveTime(){
    const now = new Date() 

    const h = String(now.getHours()).padStart(2, '0')
    const m = String(now.getMinutes()).padStart(2, '0')
    const s = String(now.getSeconds()).padStart(2, '0')
    
    let sec = intoSecond(h,m,s)
    return `${h}:${m}:${s}`
}

