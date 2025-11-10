async function addToCart(fruitName, amount){
    let res = await fetch(`/indkoebskurce/${fruitName}/${amount}`, {
        method: PUT
    })

    let json = await res.json()
    
}