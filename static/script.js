async function addToCart(fruitName, amount){
    let res = await fetch(`/indkoebskurv/${fruitName}/${amount}`, {
        method: 'PUT',
        headers: {'content-Type': 'application/json'},
    })

    let data = await res.json()
    console.log(data)
    
    const cartDiv = document.getElementById('cartList')
    cartDiv.innerHTML = ''

    data.forEach(item => {
        const div = document.createElement('div')
        div.classList.add("shoppingCartItem")

        //HEADER SECTION
        const infoDiv = document.createElement('div')
        infoDiv.textContent = `${item.name} - ${item.price} kr / stk`

        //AMOUNT SECTION
        const amountDiv = document.createElement('div')
        amountDiv.classList.add("amountController")

        const minusButton = document.createElement('button')
        minusButton.onclick = () => addToCart(item.name, -1)
        minusButton.textContent = -1

        const amountDisplay = document.createElement('div')
        amountDisplay.classList.add("amount")
        amountDisplay.textContent = `${item.amount}`

        const plusButton = document.createElement('button')
        plusButton.onclick = () => addToCart(item.name, 1)
        plusButton.textContent = +1

        amountDiv.append(minusButton, amountDisplay, plusButton)

        //TOTAL SECTION
        const totalDiv = document.createElement('div')
        totalDiv.textContent = `Total: ${item.amount * item.price} Kr.`
        
        div.append(infoDiv, amountDiv,  totalDiv)
        cartDiv.append(div)
    });
}
