const fs = require('fs');

const url = 'https://localhost:7169/api/Product';
const access_token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoic21hcnRjaG9pY2UiLCJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6ImRiOTM5MDQ0LTJiZjQtNDhkNi1iODJhLWIxOTA1MzE4YWQyZiIsImVtYWlsIjoic21hcnRjaG9pY2VAZ21haWwuY29tIiwianRpIjoiMGViYTZlZTctMzFmNy00MzU5LWIzZDQtYWRmMzdjMjY0ZmI2IiwiZXhwIjoxNzQ2ODA2MTUyLCJpc3MiOiJodHRwczovL2xvY2FsaG9zdDo3MTY5LyIsImF1ZCI6InVzZXIifQ.aB3vKzSga51OVsonCF1EOTeGZG4617bJaBYJv_OQ5lc';
// const payload = {
//     "name": "Essence Mascara Lash Princess",
//     "description": "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
//     "imageUrl": "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
//     "category": "beauty",
//     "price": 499,
//     "quantity": 80
// }

fs.readFile('./output1.json', 'utf8', (err, jsonString) => {
    if (err)
        throw err;

    let data = JSON.parse(jsonString);
    let products = data.products;

    for (let index = 160; index < 195; index++) {
        const element = products[index];
        uploadData(element)
    }

});


const uploadData = async (payload) => {
    try {
        await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${access_token}`
            },
            body: JSON.stringify(payload)
        })
        
    } catch (error) {
        console.log('error', error)
    }
}