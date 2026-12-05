const fs = require('fs');

fs.readFile('./data1.json', 'utf8', (err, jsonString) => {
    if (err)
        throw err;

    let data = JSON.parse(jsonString);

    // let categories = []
    // data.products.forEach(item => {
    //     if(!categories.includes(item.category)) {
    //         categories.push(item.category)
    //     }
    //     if(item.category === 'Home Decoration') {
    //         console.log(item.title);
    //     }
    // });

    // const categoryCount = data.products.reduce((count, product) => {
    //     const category = product.category
    //     count[category] = (count[category] || 0) + 1
    //     return count
    // }, {});

    // data.products = data.products.map(item => {
    //     return {
    //         name: item.title,
    //         description: item.description,
    //         imageUrl:  item.thumbnail,
    //         category:  item.category.replace(/-/g, "_"),
    //         price: Math.floor(item.price * 50),
    //         quantity: Math.floor((Math.random() * 10) + 1) * 10
    //     }
    // });

    // let outputData = JSON.stringify(data, null, 4);

    // fs.writeFile('output1.json', outputData, (err) => {
    //     if(err)
    //         console.log('An error occurred');
    //     else
    //         console.log('Success');
    // });

    // console.log(categories);
    // console.log(categoryCount);
    // console.log(data.products);
});

const getCategory = (category) => {
    // console.log(category);

    if (category === 'furniture' || category === 'Home Decoration')
        return 'Furniture'
    else if (category === 'beauty' || category === 'Beauty Product')
        return 'Beauty'
    else
        return category
}

