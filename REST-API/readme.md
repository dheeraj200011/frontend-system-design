status codes

🔹 1xx — Informational Responses
Code Name Meaning
100 Continue Request ka initial part mil gaya, continue bhejo
101 Switching Protocols Protocol change (HTTP → WebSocket)
102 Processing Server processing me busy
103 Early Hints Browser ko preload hints milte hain

👉 Rarely used in normal APIs, but conceptually important.

🔹 2xx — Success Responses (Most Important)
Code Name Meaning
200 OK Request successful
201 Created Resource successfully create hua
202 Accepted Request accept ho gayi, processing baad me hogi
204 No Content Success, but response body empty

📌 Example:

GET → 200
POST → 201
DELETE → 204

Interview me frequently puchte hain.

🔹 3xx — Redirection Responses
Code Name Meaning
301 Moved Permanently URL permanently change ho gaya
302 Found Temporary redirect
303 See Other Redirect after POST request
304 Not Modified Cached version use karo
307 Temporary Redirect Same method ke saath redirect
308 Permanent Redirect Permanent redirect with same method

📌 SEO me 301 important hota hai.

🔹 4xx — Client Errors (Very Important)
Code Name Meaning
400 Bad Request Invalid request syntax
401 Unauthorized Login required
403 Forbidden Access allowed nahi hai
404 Not Found Resource exist nahi karta
405 Method Not Allowed Method allowed nahi (GET vs POST)
408 Request Timeout Client slow response
409 Conflict Data conflict (duplicate entry)
410 Gone Resource permanently delete ho chuka
413 Payload Too Large Request body size zyada hai
415 Unsupported Media Type Wrong content type
422 Unprocessable Entity Validation error
429 Too Many Requests Rate limit exceed

📌 APIs me 400, 401, 403, 404, 422, 429 most common hain.

🔹 5xx — Server Errors (Critical)
Code Name Meaning
500 Internal Server Error Server crash ya unknown issue
501 Not Implemented Feature supported nahi
502 Bad Gateway Invalid upstream response
503 Service Unavailable Server down / overloaded
504 Gateway Timeout Upstream server response slow

📌 Production debugging me 500, 502, 503, 504 important hote hain.
