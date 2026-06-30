
## 1. Backend setup

```bash
cd backend
npm install
```

Edit `.env`:

```
MONGO_URL=mongodb://127.0.0.1:27017/velora      # or your MongoDB Atlas URI
JWT_SECRET=replace_with_a_long_random_string
PORT=5001
RAZORPAY_KEY_ID=your_razorpay_key_id            # optional — leave as-is to disable online payment
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CLIENT_URL=http://localhost:5173
```

Seed the database with sample products + an admin account:

```bash
npm run seed
```

This creates an admin login: **admin@velora.com / admin123**

Start the server:

```bash
npm run dev      # requires nodemon (npm i -g nodemon), or:
npm start
```

API runs at `http://localhost:5001`.

## 2. Frontend setup

```bash
cd frontend
npm install
```

Edit `.env` if your API runs elsewhere:

```
VITE_API_URL=http://localhost:5001/api
```

```bash
npm run dev
```

App runs at `http://localhost:5173`.

## 3. Using the admin dashboard

1. Log in with `admin@velora.com` / `admin123` (or any user you manually set `role: "admin"` on in MongoDB).
2. Go to `/admin` to manage products and orders.
3. Add products with comma-separated image URLs (any public image URL works, e.g. Unsplash links).

## 4. Razorpay (optional)

To enable real card/UPI payments, sign up at razorpay.com, grab your test API keys, and put them
in `backend/.env`. Without real keys, the Cash on Delivery flow works fully; selecting Razorpay
without keys configured will show a friendly message asking you to use COD instead.
