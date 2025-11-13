import express from "express"

const router = express.Router()


router.get("/", (req, res) => {
    console.log("Fetching indkøbskurv");

    // if no 'kurv' init
    if (!req.session.kurv) req.session.kurv = []

    res.json(req.session.kurv);
});

router.put("/:fruit/:amount", (req, res) => {
    const fruit = req.params.fruit
    const amount = parseInt(req.params.amount)

    let kurv = req.session.kurv

    const item = items.find(i => i.name.toLocaleLowerCase() === fruit.toLocaleLowerCase())

    let cartItem = kurv.find(i => i.name.toLocaleLowerCase() === fruit.toLocaleLowerCase())

    if(cartItem){
        cartItem.amount += amount
    }
    else{
        kurv.push({
            name: item.name,
            amount: 1,
            price: item.price,
            origin: item.origin
        })
    }

    if(cartItem && cartItem.amount === 0){
        kurv = kurv.filter(item => item.name !== cartItem.name);
    }

    req.session.kurv = kurv
    res.json(kurv)
});

router.delete("/:fruit", (req, res) => {
    console.log("Deleting fruit ")
});

export const items = [
  { name: "Apple", price: 5, origin: "Denmark" },
  { name: "Banana", price: 4, origin: "France" },
  { name: "Orange", price: 6, origin: "Spain" },
  { name: "Mango", price: 10, origin: "Italy" },
  { name: "Pineapple", price: 12, origin: "France" },
  { name: "Strawberry", price: 15, origin: "Denmark" },
  { name: "Grapes", price: 8, origin: "Spain" },
  { name: "Pear", price: 6, origin: "Denmark" },
  { name: "Kiwi", price: 7, origin: "Italy" },
  { name: "Watermelon", price: 20, origin: "Spain" }
]

export default router;
