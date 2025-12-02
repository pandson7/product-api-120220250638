const { LambdaClient, InvokeCommand } = require('@aws-sdk/client-lambda');

const lambdaClient = new LambdaClient({});

exports.handler = async (event) => {
    console.log('Custom resource event:', JSON.stringify(event, null, 2));
    
    const { RequestType, ResponseURL, StackId, RequestId, LogicalResourceId } = event;
    
    let responseStatus = 'SUCCESS';
    let responseData = {};
    
    try {
        if (RequestType === 'Create') {
            console.log('Invoking data initialization function...');
            
            const command = new InvokeCommand({
                FunctionName: process.env.INIT_FUNCTION_NAME,
                Payload: JSON.stringify({}),
            });
            
            const response = await lambdaClient.send(command);
            const payload = JSON.parse(new TextDecoder().decode(response.Payload));
            
            console.log('Initialization response:', payload);
            responseData = { Message: 'Data initialization completed' };
        } else {
            console.log('Skipping data initialization for', RequestType);
            responseData = { Message: `Skipped for ${RequestType}` };
        }
    } catch (error) {
        console.error('Error:', error);
        responseStatus = 'FAILED';
        responseData = { Error: error.message };
    }
    
    // Send response to CloudFormation
    const responseBody = JSON.stringify({
        Status: responseStatus,
        Reason: `See CloudWatch Log Stream: ${event.LogStreamName}`,
        PhysicalResourceId: LogicalResourceId,
        StackId: StackId,
        RequestId: RequestId,
        LogicalResourceId: LogicalResourceId,
        Data: responseData,
    });
    
    console.log('Response body:', responseBody);
    
    try {
        const response = await fetch(ResponseURL, {
            method: 'PUT',
            headers: {
                'Content-Type': '',
                'Content-Length': responseBody.length.toString(),
            },
            body: responseBody,
        });
        
        console.log('CloudFormation response status:', response.status);
    } catch (error) {
        console.error('Error sending response to CloudFormation:', error);
    }
    
    return { statusCode: 200 };
};
