const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const sampleProducts = [
    {
        product_id: 'ELEC001',
        name: 'iPhone 15 Pro',
        category: 'Electronics',
        brand: 'Apple',
        price: 999.99,
        description: 'Latest iPhone with advanced camera system',
        specifications: {
            weight: '187g',
            dimensions: '146.6 x 70.6 x 8.25 mm',
            color: 'Titanium Blue',
            storage: '256GB'
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'ELEC002',
        name: 'MacBook Pro 16"',
        category: 'Electronics',
        brand: 'Apple',
        price: 2499.99,
        description: 'Professional laptop with M3 Pro chip',
        specifications: {
            weight: '2.1 kg',
            dimensions: '35.57 x 24.81 x 1.68 cm',
            color: 'Space Gray',
            processor: 'M3 Pro',
            memory: '18GB',
            storage: '512GB SSD'
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'CLOTH001',
        name: 'Cotton T-Shirt',
        category: 'Clothing',
        brand: 'Nike',
        price: 29.99,
        description: 'Comfortable cotton t-shirt for everyday wear',
        specifications: {
            material: '100% Cotton',
            color: 'Navy Blue',
            sizes: ['S', 'M', 'L', 'XL'],
            care: 'Machine wash cold'
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'CLOTH002',
        name: 'Running Shoes',
        category: 'Clothing',
        brand: 'Adidas',
        price: 129.99,
        description: 'Lightweight running shoes with boost technology',
        specifications: {
            material: 'Synthetic mesh',
            color: 'Black/White',
            sizes: ['7', '8', '9', '10', '11', '12'],
            technology: 'Boost midsole'
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'HOME001',
        name: 'Office Chair',
        category: 'Home & Garden',
        brand: 'Herman Miller',
        price: 399.99,
        description: 'Ergonomic office chair with lumbar support',
        specifications: {
            weight: '15 kg',
            dimensions: '68 x 68 x 96-104 cm',
            color: 'Black',
            material: 'Mesh and plastic',
            adjustable: true
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'HOME002',
        name: 'Cordless Drill',
        category: 'Home & Garden',
        brand: 'DeWalt',
        price: 89.99,
        description: '20V MAX cordless drill with LED light',
        specifications: {
            weight: '1.4 kg',
            voltage: '20V',
            battery: 'Lithium-ion',
            chuck_size: '13mm',
            torque: '42 Nm'
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'BOOK001',
        name: 'The Great Gatsby',
        category: 'Books',
        brand: 'Penguin Classics',
        price: 12.99,
        description: 'Classic American novel by F. Scott Fitzgerald',
        specifications: {
            pages: 180,
            language: 'English',
            format: 'Paperback',
            isbn: '978-0-14-118226-4',
            publication_year: 2013
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'BOOK002',
        name: 'Clean Code',
        category: 'Books',
        brand: 'Prentice Hall',
        price: 45.99,
        description: 'A handbook of agile software craftsmanship',
        specifications: {
            pages: 464,
            language: 'English',
            format: 'Paperback',
            isbn: '978-0-13-235088-4',
            author: 'Robert C. Martin'
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'ELEC003',
        name: 'Wireless Headphones',
        category: 'Electronics',
        brand: 'Sony',
        price: 199.99,
        description: 'Noise-canceling wireless headphones',
        specifications: {
            weight: '254g',
            battery_life: '30 hours',
            color: 'Black',
            connectivity: 'Bluetooth 5.0',
            noise_canceling: true
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'HOME003',
        name: 'Coffee Maker',
        category: 'Home & Garden',
        brand: 'Keurig',
        price: 79.99,
        description: 'Single-serve coffee maker with multiple cup sizes',
        specifications: {
            weight: '2.3 kg',
            dimensions: '31 x 26 x 35 cm',
            color: 'Silver',
            capacity: '48 oz water reservoir',
            cup_sizes: ['6oz', '8oz', '10oz', '12oz']
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    }
];

exports.handler = async (event) => {
    console.log('Initializing sample data...');
    
    try {
        for (const product of sampleProducts) {
            const command = new PutCommand({
                TableName: process.env.TABLE_NAME,
                Item: product,
            });
            
            await docClient.send(command);
            console.log(`Added product: ${product.product_id}`);
        }
        
        console.log('Sample data initialization completed');
        return {
            statusCode: 200,
            body: JSON.stringify({
                message: 'Sample data initialized successfully',
                count: sampleProducts.length,
            }),
        };
    } catch (error) {
        console.error('Error initializing data:', error);
        throw error;
    }
};
