const app = Vue.createApp({
    data(){
        return{
            itemType: '',
            itemName:'' ,
            itemUrl : '',
            itemNumber : null,
            preDefItems: [
                {
                    name : 'Burrito',
                    type: 'Dinner',
                    imgUrl: 'pics/buritto.png'
                },
                {
                    name : 'Pizza',
                    type: 'Dinner',
                    imgUrl: 'pics/pizza.png'
                },
                {
                    name : "Pho Soup",
                    type: 'Dinner',
                    imgUrl : 'pics/soup.png'
                },
                {
                    name : "Spaghetti",
                    type : 'Dinner',
                    imgUrl : 'pics/spag.jpg'
                },
                {
                    name : 'Fish',
                    type : 'Dinner',
                    imgUrl : 'pics/fish.png'
                },
                {
                    name : "cake",
                    type : 'Dessert',
                    imgUrl : 'pics/cake.png'
                },
                {
                    name : 'Rice',
                    type : 'Dinner',
                    imgUrl : "pics/rice.png"
                },
                {
                    name : 'Salad',
                    type : 'Dinner',
                    imgUrl : 'pics/salad.png'
                },
                {
                    name : 'Green Soda',
                    type : "Drink",
                    imgUrl : "pics/greensoda.jpg"
                },
                {
                    name : 'Doughnut',
                    type : "Dessert",
                    imgUrl : "pics/doughnut.png"
                },
                {
                    name: 'Ice Cream',
                    type : 'Dessert',
                    imgUrl : 'pics/icecream.png'
                },
                {
                    name : 'Lemonade',
                    type : 'Drink',
                    imgUrl : 'pics/lemonade.jpg'

                }, 
                {
                    name : "PanCake",
                    type : 'Dessert',
                    imgUrl : 'pics/pancake.png'
                },
                {
                    name : "water",
                    type : 'Drink',
                    imgUrl : 'pics/water.png'
                }
            ],
            order : []
        }
    },
    methods : {
        addItem(){
            let item = {
                name : this.itemName,
                number : this.itemNumber,
                url : this.itemUrl
            }
            this.order.push(item)
            this.itemType = ''
            this.itemName = ''
            this.itemNumber = null
            this.itemUrl = ''
        },
        newUrl(e){
            this.itemUrl = e.target.options[e.target.selectedIndex].getAttribute('data-url')
        }
    }
})

app.mount('#app')