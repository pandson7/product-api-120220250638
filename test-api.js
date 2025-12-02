const https = require('https');

const API_BASE_URL = 'https://3825fzwpq4.execute-api.us-east-1.amazonaws.com/prod';

function makeRequest(path) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: '3825fzwpq4.execute-api.us-east-1.amazonaws.com',
            port: 443,
            path: `/prod${path}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        };

        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => {
                data += chunk;
            });
            res.on('end', () => {
                resolve({
                    statusCode: res.statusCode,
                    headers: res.headers,
                    body: data
                });
            });
        });

        req.on('error', (error) => {
            reject(error);
        });

        req.end();
    });
}

async function testAPI() {
    console.log('Testing Product API...\n');

    try {
        // Test GET /products
        console.log('1. Testing GET /products');
        const productsResponse = await makeRequest('/products');
        console.log(`Status: ${productsResponse.statusCode}`);
        console.log(`Response: ${productsResponse.body.substring(0, 200)}...`);
        
        if (productsResponse.statusCode === 200) {
            const products = JSON.parse(productsResponse.body);
            console.log(`✅ Found ${products.count} products`);
        } else {
            console.log('❌ Failed to get products');
        }

        console.log('\n2. Testing GET /products/ELEC001');
        const productResponse = await makeRequest('/products/ELEC001');
        console.log(`Status: ${productResponse.statusCode}`);
        console.log(`Response: ${productResponse.body.substring(0, 200)}...`);
        
        if (productResponse.statusCode === 200) {
            const product = JSON.parse(productResponse.body);
            console.log(`✅ Found product: ${product.name}`);
        } else {
            console.log('❌ Failed to get individual product');
        }

        console.log('\n3. Testing GET /products/INVALID');
        const invalidResponse = await makeRequest('/products/INVALID');
        console.log(`Status: ${invalidResponse.statusCode}`);
        console.log(`Response: ${invalidResponse.body}`);
        
        if (invalidResponse.statusCode === 404) {
            console.log('✅ Correctly returned 404 for invalid product');
        } else {
            console.log('❌ Did not handle invalid product correctly');
        }

    } catch (error) {
        console.error('Error testing API:', error);
    }
}

testAPI();
