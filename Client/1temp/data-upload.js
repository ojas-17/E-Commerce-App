const fs = require('fs');

const url = 'https://localhost:7169/api/Product';
const access_token = 'eyJhb.....';

fs.readFile('./output1.json', 'utf8', async (err, jsonString) => {
    if (err)
        throw err;

    let data = JSON.parse(jsonString);
    let products = data.products;
    let startIndex = 160;
    let endIndex = startIndex + 40;

    for (let index = startIndex; index < endIndex; index++) {
        const element = products[index];
        await uploadData(element)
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