Here’s a clean, developer-friendly **README.md** for your Recipes API — structured, readable, and ready to drop into your project 🍲📘

---

# **📘 Recipes API – README**

A simple Express.js API for managing recipes.
It supports operations to **create**, **read**, **update**, and **delete** recipe items stored in an in-memory array.

---

## **📌 Base URL**

```
http://localhost:5000/api/recepices
```

---

# **📚 API Endpoints**

## **1️⃣ Get All Recipes**

**URL:**

```
GET /getdata
```

**Description:**
Retrieves the complete list of recipes stored on the server.

**Response Example:**

```json
{
  "message": "data retrieved success",
  "data": [ ... ]
}
```

---

## **2️⃣ Get Recipe by ID**

**URL:**

```
GET /getdata/:id
```

**Description:**
Fetches details of a single recipe using its ID.
If the recipe does not exist, a 404 is returned.

**Example:**

```
GET /getdata/3
```

---

## **3️⃣ Create a New Recipe**

**URL:**

```
POST /create
```

**Description:**
Creates a new recipe using the data provided in the request body.

**Required JSON Body:**

```json
{
  "reciepieName": "Tomato Soup",
  "procedure": "Blend tomatoes...",
  "duration": 15
}
```

**Successful Response:**

```json
{
  "message": "recepie created successfully",
  "data": { ... }
}
```

---

## **4️⃣ Update an Existing Recipe**

**URL:**

```
PUT /update/:id
```

**Description:**
Updates an existing recipe’s name, procedure, or duration.
Returns 404 if the ID is not found.

**Example Body:**

```json
{
  "reciepieName": "Updated Dish",
  "procedure": "New steps...",
  "duration": 20
}
```

---

## **5️⃣ Delete a Recipe**

**URL:**

```
DELETE /delete/:id
```

**Description:**
Deletes a recipe permanently from the list.
Returns 404 if the recipe with the given ID does not exist.

---

# **🧩 Project Structure**

```
project/
│
├── Controller/
│   └── reciepieController.js
│
├── Router/
│   └── ReciepieRouter.js
│
├── server.js
└── README.md
```

---

# **🛠️ Technologies Used**

* Node.js
* Express.js
* CORS
* dotenv

---

# **🚀 How to Run the Project**

### **1. Install dependencies**

```
npm install
```

### **2. Create a `.env` file**

```
PORT=5000
```

### **3. Start the server**

```
npm start
```

### **4. Test APIs using Postman or any REST client**

---

If you want, I can also generate:

✅ Swagger/OpenAPI documentation
✅ A formatted table of endpoints
✅ A frontend example to consume these APIs

Just say the word.

//API DOCUMENTATION
[link](https://documenter.getpostman.com/view/44991925/2sB3dK1Cj6#4f890f5e-57ac-438f-b0df-975961a735d1)