# Technical Design Document

## Architecture Overview

The Product API system follows a serverless architecture pattern using AWS services. The solution consists of API Gateway for HTTP endpoints, Lambda functions for business logic, and DynamoDB for data storage.

## System Components

### 1. API Gateway
- **Purpose**: HTTP API endpoint management and routing
- **Configuration**: REST API with CORS enabled
- **Endpoints**:
  - `GET /products` - List all products
  - `GET /products/{id}` - Get specific product by ID
- **Features**: Request validation, throttling, and monitoring

### 2. Lambda Functions
- **Runtime**: Node.js 18.x
- **Functions**:
  - `getProducts` - Handles listing all products
  - `getProductById` - Handles single product retrieval
  - `initializeData` - Populates sample data (deployment time)
- **Memory**: 256 MB
- **Timeout**: 30 seconds

### 3. DynamoDB Table
- **Table Name**: `ProductsTable`
- **Partition Key**: `product_id` (String)
- **Billing Mode**: On-demand
- **Attributes**: Flexible JSON schema supporting:
  - `product_id` (String, required)
  - `name` (String, required)
  - `category` (String, required)
  - `brand` (String, required)
  - Additional dynamic attributes

## Data Model

### Product Schema
```json
{
  "product_id": "string",
  "name": "string",
  "category": "string",
  "brand": "string",
  "price": "number",
  "description": "string",
  "specifications": {
    "weight": "string",
    "dimensions": "string",
    "color": "string",
    "material": "string"
  },
  "availability": "boolean",
  "created_at": "string",
  "updated_at": "string"
}
```

## API Specification

### GET /products
- **Description**: Retrieve all products
- **Response**: Array of product objects
- **Status Codes**: 200 (success), 500 (server error)

### GET /products/{id}
- **Description**: Retrieve specific product by ID
- **Parameters**: `id` (path parameter)
- **Response**: Single product object
- **Status Codes**: 200 (success), 404 (not found), 500 (server error)

## Infrastructure as Code

### CDK Stack Components
- **API Gateway**: REST API with Lambda integration
- **Lambda Functions**: Node.js runtime with DynamoDB permissions
- **DynamoDB Table**: On-demand billing with flexible schema
- **IAM Roles**: Least privilege access for Lambda functions

## Security Considerations

- **IAM Roles**: Lambda functions have minimal required permissions
- **API Gateway**: CORS configuration for web client access
- **DynamoDB**: Encryption at rest enabled by default
- **Input Validation**: Parameter validation at API Gateway level

## Deployment Strategy

1. **CDK Deployment**: Single stack deployment
2. **Data Initialization**: Custom resource to populate sample data
3. **Testing**: Automated endpoint testing post-deployment
4. **Monitoring**: CloudWatch logs and metrics enabled

## Sample Data Structure

The system will include 10+ sample products across categories:
- Electronics (smartphones, laptops)
- Clothing (shirts, shoes)
- Home & Garden (furniture, tools)
- Books (fiction, technical)

Each product will demonstrate flexible schema usage with varying attributes to showcase DynamoDB's schema flexibility.

## Performance Considerations

- **DynamoDB**: On-demand scaling for variable workloads
- **Lambda**: Cold start optimization with minimal dependencies
- **API Gateway**: Built-in caching capabilities available
- **Response Time**: Target sub-2 second response times

## Error Handling

- **Structured Responses**: Consistent JSON error format
- **HTTP Status Codes**: Proper status code usage
- **Logging**: Comprehensive CloudWatch logging
- **Retry Logic**: Built-in AWS service retry mechanisms
