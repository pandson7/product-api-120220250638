# Product API Architecture Diagrams

This directory contains AWS architecture diagrams for the Product API project, generated based on the technical design specifications.

## Generated Diagrams

### 1. Product API Architecture (`product-api-architecture.png`)
**Purpose**: High-level overview of the system architecture
**Components**:
- Client (User)
- API Gateway (REST API)
- Lambda Functions (getProducts, getProductById, initializeData)
- DynamoDB (ProductsTable)

**Flow**: Shows the basic request flow from client through API Gateway to Lambda functions and DynamoDB storage.

### 2. Product API Detailed Architecture (`product-api-detailed-architecture.png`)
**Purpose**: Comprehensive view including security, monitoring, and multiple client types
**Components**:
- Client Layer: Web Client, Mobile Client
- API Layer: API Gateway
- Serverless Compute: Lambda Functions
- Data Storage: DynamoDB ProductsTable
- Monitoring: CloudWatch Logs & Metrics
- Security: IAM Roles and Policies

**Flow**: Detailed data flow showing different operation types (Scan/Query, GetItem, PutItem) and monitoring/security integrations.

### 3. Product API Deployment Architecture (`product-api-deployment-architecture.png`)
**Purpose**: Infrastructure deployment process using AWS CDK
**Components**:
- Developer workflow
- AWS CDK Application
- CloudFormation Stack
- All deployed AWS resources with their relationships

**Flow**: Shows the deployment pipeline from developer using CDK to deployed AWS infrastructure.

## Architecture Highlights

### Serverless Design
- **API Gateway**: Manages HTTP endpoints with built-in throttling and CORS
- **Lambda Functions**: Serverless compute for business logic (Node.js 18.x)
- **DynamoDB**: NoSQL database with on-demand scaling

### Security Features
- **IAM Roles**: Least privilege access for Lambda functions
- **API Gateway**: Request validation and CORS configuration
- **DynamoDB**: Encryption at rest enabled by default

### Monitoring & Observability
- **CloudWatch**: Centralized logging and metrics
- **API Gateway**: Built-in request/response logging
- **Lambda**: Automatic function metrics and error tracking

### Data Model
- **Flexible Schema**: DynamoDB supports dynamic product attributes
- **Partition Key**: `product_id` for efficient single-item lookups
- **Sample Data**: Automated initialization with diverse product categories

## API Endpoints

1. **GET /products**: Retrieve all products (uses DynamoDB Scan)
2. **GET /products/{id}**: Retrieve specific product (uses DynamoDB GetItem)

## Deployment Strategy

The system uses AWS CDK for Infrastructure as Code:
- Single CloudFormation stack deployment
- Automated sample data population
- Built-in monitoring and logging configuration

## Performance Considerations

- **DynamoDB**: On-demand billing for variable workloads
- **Lambda**: 256MB memory, 30-second timeout
- **API Gateway**: Built-in caching capabilities available
- **Target Response Time**: Sub-2 second response times

All diagrams follow AWS Well-Architected Framework principles focusing on reliability, security, performance efficiency, and cost optimization.
