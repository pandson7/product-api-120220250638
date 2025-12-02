# Product API - AWS CDK Project

A serverless Product API built with AWS CDK, Lambda, and DynamoDB.

## Overview

This project implements a RESTful API for managing products using AWS serverless technologies. The API provides endpoints to retrieve products and individual product details.

## Architecture

- **AWS Lambda**: Serverless compute for API endpoints
- **Amazon DynamoDB**: NoSQL database for product storage
- **Amazon API Gateway**: REST API management and routing
- **AWS CDK**: Infrastructure as Code for deployment

## API Endpoints

- `GET /products` - Retrieve all products
- `GET /products/{id}` - Retrieve a specific product by ID

## Project Structure

```
├── bin/                    # CDK app entry point
├── lib/                    # CDK stack definitions
├── lambda/                 # Lambda function source code
├── specs/                  # Project specifications
├── generated-diagrams/     # Architecture diagrams
├── pricing/               # Cost analysis
├── qr-code/               # QR code for repository access
└── tasks/                 # Task definitions
```

## Prerequisites

- Node.js 18.x or later
- AWS CLI configured
- AWS CDK CLI installed

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Deployment

1. Bootstrap CDK (first time only):
   ```bash
   cdk bootstrap
   ```

2. Deploy the stack:
   ```bash
   cdk deploy
   ```

## Testing

Run the test API script:
```bash
node test-api.js
```

## Cost Analysis

See the `pricing/` directory for detailed cost analysis and estimates.

## Architecture Diagrams

Visual representations of the system architecture are available in the `generated-diagrams/` directory.

## Development

The project includes:
- TypeScript configuration
- Jest testing framework
- AWS CDK for infrastructure
- Lambda functions for API logic

## License

This project is for demonstration purposes.
