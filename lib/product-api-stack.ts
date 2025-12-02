import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';
import * as path from 'path';

export class ProductApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const suffix = '120220250638';

    // DynamoDB Table
    const productsTable = new dynamodb.Table(this, `ProductsTable${suffix}`, {
      tableName: `ProductsTable${suffix}`,
      partitionKey: { name: 'product_id', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // Enable auto scaling
    productsTable.autoScaleReadCapacity({
      minCapacity: 1,
      maxCapacity: 10,
    }).scaleOnUtilization({
      targetUtilizationPercent: 70,
    });

    productsTable.autoScaleWriteCapacity({
      minCapacity: 1,
      maxCapacity: 10,
    }).scaleOnUtilization({
      targetUtilizationPercent: 70,
    });

    // Lambda Functions
    const getProductsFunction = new lambda.Function(this, `GetProductsFunction${suffix}`, {
      functionName: `GetProductsFunction${suffix}`,
      runtime: lambda.Runtime.NODEJS_20_X,
      handler: 'get-products.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../lambda')),
      environment: {
        TABLE_NAME: productsTable.tableName,
      },
      timeout: cdk.Duration.seconds(30),
    });

    const getProductByIdFunction = new lambda.Function(this, `GetProductByIdFunction${suffix}`, {
      functionName: `GetProductByIdFunction${suffix}`,
      runtime: lambda.Runtime.NODEJS_20_X,
      handler: 'get-product-by-id.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../lambda')),
      environment: {
        TABLE_NAME: productsTable.tableName,
      },
      timeout: cdk.Duration.seconds(30),
    });

    const initializeDataFunction = new lambda.Function(this, `InitializeDataFunction${suffix}`, {
      functionName: `InitializeDataFunction${suffix}`,
      runtime: lambda.Runtime.NODEJS_20_X,
      handler: 'initialize-data.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../lambda')),
      environment: {
        TABLE_NAME: productsTable.tableName,
      },
      timeout: cdk.Duration.minutes(5),
    });

    // Grant permissions
    productsTable.grantReadData(getProductsFunction);
    productsTable.grantReadData(getProductByIdFunction);
    productsTable.grantWriteData(initializeDataFunction);

    // API Gateway
    const api = new apigateway.RestApi(this, `ProductApi${suffix}`, {
      restApiName: `ProductApi${suffix}`,
      description: 'Product API for accessing product specifications',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'X-Amz-Date', 'Authorization', 'X-Api-Key'],
      },
    });

    // API Resources and Methods
    const products = api.root.addResource('products');
    products.addMethod('GET', new apigateway.LambdaIntegration(getProductsFunction));

    const productById = products.addResource('{id}');
    productById.addMethod('GET', new apigateway.LambdaIntegration(getProductByIdFunction));

    // Custom Resource for Data Initialization
    const initDataProvider = new lambda.Function(this, `InitDataProvider${suffix}`, {
      functionName: `InitDataProvider${suffix}`,
      runtime: lambda.Runtime.NODEJS_20_X,
      handler: 'init-data-provider.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../lambda')),
      environment: {
        INIT_FUNCTION_NAME: initializeDataFunction.functionName,
      },
      timeout: cdk.Duration.minutes(10),
    });

    initDataProvider.addToRolePolicy(new iam.PolicyStatement({
      actions: ['lambda:InvokeFunction'],
      resources: [initializeDataFunction.functionArn],
    }));

    new cdk.CustomResource(this, `InitializeData${suffix}`, {
      serviceToken: initDataProvider.functionArn,
    });

    // Outputs
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'Product API URL',
    });

    new cdk.CfnOutput(this, 'TableName', {
      value: productsTable.tableName,
      description: 'DynamoDB Table Name',
    });
  }
}
