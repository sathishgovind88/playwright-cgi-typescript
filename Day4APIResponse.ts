interface APIResponseModel {
    requestId:string;
    response :string;
    responseTime:number
}
 
function validateAPIResponse (data:APIResponseModel):boolean{
 
    if (data.response.trim().length === 0){
        return false;
    }
    
    if (data.responseTime > 3000){
        return false;
    }
    
    return true;     
}
 
let resobj :APIResponseModel = { 
    requestId : "REQ123",
    response : "Your order is shipped",
    responseTime : 4500  
}

console.log(validateAPIResponse(resobj));