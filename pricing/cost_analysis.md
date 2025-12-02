# AWS Cost Analysis Report: Product API Project

**Generated on:** December 2, 2025  
**Project:** Product API - Serverless Architecture  
**Region:** US East (N. Virginia)  
**Pricing Model:** On-Demand

## Executive Summary

This cost analysis provides detailed pricing estimates for the Product API serverless architecture using AWS Lambda, API Gateway, and DynamoDB. The solution is designed for variable workloads with on-demand scaling capabilities.

## Architecture Overview

The Product API system consists of:
- **API Gateway REST API** - HTTP endpoint management and routing
- **AWS Lambda Functions** - Serverless compute for business logic (Node.js 18.x, 256MB memory)
- **Amazon DynamoDB** - NoSQL database with on-demand billing
- **CloudWatch** - Monitoring and logging (included in service costs)

## Detailed Cost Breakdown

### 1. AWS Lambda

**Configuration:**
- Runtime: Node.js 18.x
- Memory: 256 MB (0.25 GB)
- Timeout: 30 seconds
- Functions: 3 (getProducts, getProductById, initializeData)

**Pricing Structure:**
- **Requests:** $0.0000002 per request
- **Compute (GB-Second):**
  - Tier 1 (0-6B GB-seconds): $0.0000166667 per GB-second
  - Tier 2 (6B-15B GB-seconds): $0.0000150000 per GB-second
  - Tier 3 (15B+ GB-seconds): $0.0000133334 per GB-second

**Monthly Cost Scenarios:**

| Usage Level | Requests/Month | Avg Duration | GB-Seconds | Request Cost | Compute Cost | Total Lambda Cost |
|-------------|----------------|--------------|------------|--------------|--------------|-------------------|
| **Low** | 10,000 | 500ms | 1,250 | $0.002 | $0.021 | **$0.023** |
| **Medium** | 100,000 | 750ms | 18,750 | $0.020 | $0.313 | **$0.333** |
| **High** | 1,000,000 | 1,000ms | 250,000 | $0.200 | $4.167 | **$4.367** |

### 2. Amazon API Gateway

**Configuration:**
- Type: REST API
- Features: CORS enabled, request validation, throttling

**Pricing Structure:**
- **First 333M requests/month:** $3.50 per million requests
- **Next 667M requests/month:** $2.80 per million requests
- **Next 19B requests/month:** $2.38 per million requests
- **Over 20B requests/month:** $1.51 per million requests

**Monthly Cost Scenarios:**

| Usage Level | Requests/Month | Cost per Million | Total API Gateway Cost |
|-------------|----------------|------------------|------------------------|
| **Low** | 10,000 | $3.50 | **$0.035** |
| **Medium** | 100,000 | $3.50 | **$0.350** |
| **High** | 1,000,000 | $3.50 | **$3.500** |

### 3. Amazon DynamoDB

**Configuration:**
- Billing Mode: On-demand
- Table: ProductsTable with flexible JSON schema
- Estimated item size: 2KB average

**Pricing Structure:**
- **Read Request Units:** $0.125 per million RRUs
- **Write Request Units:** $0.625 per million WRUs
- **Storage:** First 25 GB free, then $0.25 per GB-month

**Monthly Cost Scenarios:**

| Usage Level | Read Requests | Write Requests | Storage (GB) | Read Cost | Write Cost | Storage Cost | Total DynamoDB Cost |
|-------------|---------------|----------------|--------------|-----------|------------|--------------|---------------------|
| **Low** | 8,000 | 2,000 | 0.1 | $0.001 | $0.001 | $0.000 | **$0.002** |
| **Medium** | 80,000 | 20,000 | 1.0 | $0.010 | $0.013 | $0.000 | **$0.023** |
| **High** | 800,000 | 200,000 | 10.0 | $0.100 | $0.125 | $0.000 | **$0.225** |

## Total Monthly Cost Summary

| Usage Scenario | Lambda | API Gateway | DynamoDB | **Total Monthly Cost** |
|----------------|--------|-------------|----------|------------------------|
| **Low Usage** | $0.023 | $0.035 | $0.002 | **$0.060** |
| **Medium Usage** | $0.333 | $0.350 | $0.023 | **$0.706** |
| **High Usage** | $4.367 | $3.500 | $0.225 | **$8.092** |

## Annual Cost Projections

| Usage Scenario | Monthly Cost | Annual Cost |
|----------------|--------------|-------------|
| **Low Usage** | $0.060 | **$0.72** |
| **Medium Usage** | $0.706 | **$8.47** |
| **High Usage** | $8.092 | **$97.10** |

## Cost Optimization Recommendations

### Immediate Optimizations
1. **Lambda Memory Optimization**: Monitor actual memory usage and adjust from 256MB if needed
2. **API Gateway Caching**: Consider enabling caching for frequently accessed endpoints
3. **DynamoDB Query Optimization**: Use efficient query patterns to minimize RRU consumption
4. **Lambda Cold Start Reduction**: Implement connection pooling and optimize initialization code

### Long-term Strategies
1. **Reserved Capacity**: Consider DynamoDB reserved capacity for predictable workloads
2. **Lambda Provisioned Concurrency**: For consistent performance requirements
3. **API Gateway HTTP API**: Consider migrating to HTTP API for lower costs ($1.00 vs $3.50 per million)
4. **CloudWatch Logs Retention**: Set appropriate log retention periods to control storage costs

## Free Tier Benefits

**AWS Free Tier includes:**
- **Lambda:** 1M requests and 400,000 GB-seconds per month (permanent)
- **API Gateway:** 1M API calls per month (12 months for new accounts)
- **DynamoDB:** 25 GB storage, 25 RRUs, 25 WRUs per month (permanent)

**Free Tier Impact:**
- Low usage scenario would be completely covered by free tier
- Medium usage would have minimal costs after free tier benefits
- High usage would benefit from free tier base allowances

## Assumptions and Exclusions

### Assumptions
- **Request Distribution:** 80% read operations, 20% write operations
- **Average Response Time:** 500ms-1000ms per Lambda execution
- **Data Growth:** Linear growth pattern for storage requirements
- **Geographic Distribution:** Single region deployment (us-east-1)
- **Availability:** Standard availability requirements (no multi-region setup)

### Exclusions
- **Data Transfer Costs:** Minimal for API responses under 1MB
- **CloudWatch Detailed Monitoring:** Basic monitoring included
- **Route 53 DNS:** If custom domain is required
- **AWS WAF:** If additional security features are needed
- **Development and Testing Costs:** Separate environment costs
- **Third-party Integrations:** External service costs

## Monitoring and Alerting Recommendations

1. **Set up CloudWatch Billing Alerts** at $1, $5, and $10 thresholds
2. **Monitor Lambda Duration** to optimize memory allocation
3. **Track DynamoDB Throttling** to identify capacity issues
4. **Review API Gateway 4xx/5xx Errors** to reduce unnecessary costs
5. **Implement Cost Allocation Tags** for better cost tracking

## Conclusion

The Product API serverless architecture provides excellent cost efficiency for variable workloads:

- **Startup/Development Phase:** Costs under $1/month with free tier benefits
- **Production Workloads:** Scales cost-effectively from $8-97/year depending on usage
- **No Fixed Costs:** Pay only for actual usage with automatic scaling
- **Operational Efficiency:** Minimal infrastructure management overhead

The serverless approach ensures costs remain proportional to actual usage while providing enterprise-grade scalability and reliability.

---

**Note:** All prices are based on AWS pricing as of December 2025 for US East (N. Virginia) region. Actual costs may vary based on specific usage patterns and AWS pricing changes.
