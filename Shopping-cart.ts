interface Cart{
    id: number;
    item: string;
    category: string;
    orderNumber: number;
    price: number;
}
class shoppingCart{
    private myCart: Cart[] = []
    public addToMyCart(id: number, item: string, category: string, orderNumber: number, price: number): void{
        const newCart: Cart = {id, item, category, orderNumber, price}
        this.myCart.push(newCart)
        console.log(`Added "${item}" to cart`)
    }
    public searchByItem(Item: string): Cart|null{
        this.myCart.sort((a,b)=>a.item.localeCompare(b.item))
        let left = 0
        let right = this.myCart.length - 1
        while(left<=right){
            const mid = Math.floor((left + right)/2)
            const ChosenItem = this.myCart[mid]
            if(ChosenItem.item===Item){
                return ChosenItem
            }else if(ChosenItem.item.localeCompare(Item)<0){
                left = mid + 1
            }else{
                right = mid - 1
            }
        }
        return null
    }
    public sortByPrice(){
        this.myCart.sort((a,b)=>b.price - a.price)
    }
    public calculateTotalPrice(): number {
    return this.myCart.reduce((total, cart) => total + cart.price, 0);
    }
    public removeFromCart(id: number): void {
    this.myCart = this.myCart.filter(cart => cart.id !== id);
}

}



const NewCart = new shoppingCart()
NewCart.addToMyCart(2, "Bread", "Food", 40, 2000)
NewCart.addToMyCart(3, "Brandy", "Wine", 53, 82000)
NewCart.addToMyCart(1, "Ball", "Sports", 3, 8000)
NewCart.addToMyCart(4, "Blade", "Equipment", 65, 500)
NewCart.addToMyCart(5, "Bible", "Devotion", 76, 15000)
NewCart.addToMyCart(6, "Buttons", "Home", 21, 600)
const foundCart = NewCart.searchByItem("Bread")
console.log("Found Item 4...", foundCart)
