HTTP me HEAD, OPTIONS, CONNECT, TRACE bhi request methods hote hain (GET, POST jaise), lekin ye advanced / less-used methods category me aate hain. Inka use mostly debugging, metadata checking, proxy communication, aur server capability discovery ke liye hota hai. 🌐

Chalo ek-ek karke simple language me samajhte hain:

🔹 1. HEAD Method

👉 HEAD bilkul GET jaisa hota hai, but response body return nahi karta — sirf headers return karta hai.

Use case:

File exist karti hai ya nahi check karna
Response size check karna
Metadata check karna

Example:

HEAD /users

Server response:

Status: 200 OK
Content-Length: 1200
Content-Type: application/json

Body nahi milegi.

🔹 2. OPTIONS Method

👉 OPTIONS batata hai ki server kaun-kaun se HTTP methods support karta hai.

Use case:

API capabilities check karna
CORS (Cross-Origin Resource Sharing) me important

Example:

OPTIONS /users

Response:

Allow: GET, POST, PUT, DELETE
🔹 3. CONNECT Method

👉 CONNECT client aur server ke beech secure tunnel establish karta hai (mostly HTTPS ke liye proxy servers me).

Use case:

SSL/HTTPS connection create karna
Proxy server communication

Example:

CONNECT example.com:443

Ye secure channel banata hai 🔐

🔹 4. TRACE Method

👉 TRACE request ko server tak bhejkar same request wapas response me return karta hai.

Use case:

Debugging
Check karna request route me modify to nahi hui

Example:

TRACE /users

Response me same request reflect hoti hai.

⚠️ Security reasons ki wajah se often disabled hota hai production servers me.
