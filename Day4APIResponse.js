"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function validateAPIResponse(data) {
    if (data.response.trim().length === 0) {
        return false;
    }
    if (data.responseTime > 3000) {
        return false;
    }
    return true;
}
let resobj = {
    requestId: "REQ123",
    response: "Your order is shipped",
    responseTime: 4500
};
console.log(validateAPIResponse(resobj));
//# sourceMappingURL=Day4APIResponse.js.map