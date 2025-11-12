async function addToCart(fruitName, amount){
    let res = await fetch(`/indkoebskurv/${fruitName}/${amount}`, {
        method: 'PUT',
        headers: {'content-Type': 'application/json'},
    })

    let json = await res.json()
    console.log(json);
    
    
}
