# CropBridge 🌾

**CropBridge** is a full-stack web application that bridges the gap between farmers and consumers. It enables farmers to showcase their produce, connect with buyers, and build trust — all in one platform. Now enhanced with **AI-powered market price predictions** using XGBoost machine learning!

🚀 **Winner of the Full Stack Web Development Hackathon** at the University of South Asia — built by Team Terminator 🏆

---

## 💡 Challenge (Given Scenario)

**Build a full-stack web application that connects farmers and consumers.**

We responded with **CropBridge** — a modern, scalable agri-tech solution empowering both farmers and consumers with direct marketplace access and AI-powered insights.

---

## ❗ The Problem (That Needs to Be Solved)

Farmers in many regions face major hurdles:

- ❌ Limited or no digital presence
- ❌ Dependence on middlemen who reduce their profit margins
- ❌ Lack of direct connection and trust with consumers
- ❌ No centralized online platform to market their goods
- ❌ Uncertainty about current market prices for their crops

---

## ✅ Our Developed Solution

**CropBridge** directly addresses these issues by offering:

- 🌾 **Farmer Profiles** — Showcase farm products, locations, and background
- 🛒 **Consumer Dashboard** — Browse goods by category, farm
- 💬 **Real-Time Messaging** — WebSocket-powered instant communication with online status
- 📦 **Order Management** — Simple, secure order placement and tracking
- ⚙️ **Admin Panel** — Manage users, listings, categories
- 📈 **AI Price Prediction** — ML-powered market price forecasting using XGBoost
- 📊 **Farmer Analytics** — Dashboard with revenue tracking and inventory management
- 🔐 **Trust Building** — Transparent and localized digital marketplace

---

## Technologies Used

### Frontend
- **React JS** - UI library
- **Tailwind CSS** - Styling
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **Axios** - API calls

### Backend
- **Node.js & Express.js** - Server
- **MongoDB** - Database
- **Socket.io** - Real-time WebSocket communication
- **JWT** - Authentication
- **Axios** - HTTP client for ML service

### Machine Learning
- **Python** - Programming language
- **FastAPI** - ML service API
- **XGBoost** - Price prediction model
- **Pandas & NumPy** - Data processing
- **Scikit-learn** - Model evaluation
- **Joblib** - Model persistence

### Hosting
- **Vercel** - Frontend & Backend deployment

---

## 🧩 Features Overview

| Role       | Features                                                                          |
|------------|-----------------------------------------------------------------------------------|
| 👨‍🌾 Farmer  | Register, create profile, list products, manage inventory, **AI price predictions**, view orders, messaging, revenue dashboard  |
| 🛒 Consumer | Browse products, search by category, message farmers, add to cart, place orders, order tracking  |
| 🛠️ Admin   | Manage users, products, orders, categories, full dashboard control              |
| 🤖 AI/ML   | XGBoost-based price prediction, historical data analysis, confidence ranges              |
| 🔐 Auth    | Role-based access control (Farmer, Consumer, Admin)                                                         |

---

## 🎯 Key Features

### 1. **AI-Powered Price Prediction** 📊
- Machine learning model trained on historical agricultural market data
- Predicts current market prices for various crops across different districts
- Shows price ranges (lower, predicted, upper bounds)
- Helps farmers make informed pricing decisions
- Based on real APMC (Agricultural Produce Market Committee) data

### 2. **Farmer Dashboard** 📈
- Real-time revenue tracking
- Inventory management with low stock alerts
- Order management (pending, accepted, completed)
- Product listing and updates
- AI price prediction tool

### 3. **Real-Time Messaging** 💬
- WebSocket-powered instant messaging using Socket.io
- Online/offline status indicators
- Typing indicators
- Read receipts
- Message notifications
- REST API fallback for reliability

### 4. **Consumer Experience** 🛒
- Browse products by category
- View farmer profiles and farm locations
- Direct messaging with farmers
- Shopping cart functionality
- Order tracking

### 5. **Admin Control Panel** ⚙️
- User management
- Category management
- Product moderation
- Order oversight
- Platform analytics

---

## Getting Started

### Prerequisites

- Node.js and npm installed
- VS Code or any other code editor
- Git (optional, for cloning the repository)

### Project Structure

```plaintext
CropBridge/
├── client/                            # React Frontend
│   ├── public/
│   │   └── logo.png                   # Application logo
│   ├── src/
│   │   ├── assets/                    # Images and static files
│   │   ├── components/                # Reusable UI components
│   │   ├── pages/                     # Page components
│   │   │   ├── farmer/                # Farmer-specific pages
│   │   │   └── admin/                 # Admin-specific pages
│   │   ├── redux/                     # State management
│   │   │   ├── store.js
│   │   │   └── slices/                # Redux slices
│   │   ├── App.jsx                    # React Router setup
│   │   └── main.jsx                   # Application entry point
│   ├── .env                           # Frontend environment variables
│   └── package.json
│
├── api/                               # Node.js Backend
│   ├── controllers/                   # Business logic
│   ├── db/                            # Database connection
│   ├── models/                        # MongoDB schemas
│   ├── routes/                        # API routes
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── priceRoutes.js             # Price prediction route
│   │   ├── messageRoutes.js           # Messaging route
│   │   └── ...
│   ├── socket/                        # WebSocket handlers
│   │   └── socketHandler.js           # Socket.io event handlers
│   ├── utils/                         # Helper functions
│   ├── .env                           # Backend environment variables
│   └── index.js                       # Server entry point with Socket.io
│
└── ml-service/                        # Python ML Service
    ├── app.py                         # FastAPI application
    ├── train_xgboost_model.py         # Model training script
    ├── xgb_price_model.pkl            # Trained ML model
    ├── xgb_price_model_metadata.txt   # Model metadata
    ├── Price_Agriculture_commodities_Week.csv  # Training data
    └── requirements.txt               # Python dependencies
```

### Setup Instructions

#### 1. **Clone the Repository**

```bash
git clone https://github.com/yourusername/cropbridge.git
cd cropbridge
```

#### 2. **Backend Setup (Node.js API)**

Navigate to the API directory:
```bash
cd api
```

Create a `.env` file:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=90d
```

Install dependencies and start:
```bash
npm install
npm run dev
```

Backend will run on: `http://localhost:5000`

#### 3. **Frontend Setup (React)**

Navigate to the client directory:
```bash
cd client
```

Create a `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

Install dependencies and start:
```bash
npm install
npm run dev
```

Frontend will run on: `http://localhost:5173`

#### 4. **ML Service Setup (Python FastAPI)**

Navigate to the ML service directory:
```bash
cd ml-service
```

Install Python dependencies:
```bash
pip install fastapi uvicorn pandas numpy xgboost scikit-learn joblib
```

Train the model (first time only):
```bash
python train_xgboost_model.py
```

Start the ML service:
```bash
uvicorn app:app --reload
```

ML service will run on: `http://127.0.0.1:8000`

#### 5. **Access the Application**

- **Frontend:** [http://localhost:5173](http://localhost:5173)
- **Backend API:** [http://localhost:5000](http://localhost:5000)
- **ML Service:** [http://127.0.0.1:8000](http://127.0.0.1:8000)
- **ML API Docs:** [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

---

## 🤖 ML Model Details

### Price Prediction Model
- **Algorithm:** XGBoost Regressor
- **Features Used:**
  - `price_lag_1`: Previous day's price
  - `month`: Month of the year
  - `day_of_week`: Day of the week
- **Performance:**
  - MAE (Mean Absolute Error): ~53.05
  - MAPE (Mean Absolute Percentage Error): ~2.50%
- **Data Source:** APMC agricultural commodity prices
- **Price Unit:** Per quintal (100kg)
- **Predictions Include:** Lower bound, predicted price, upper bound

### Training Data
The model is trained on historical agricultural market data from various districts in India, including crops like Paddy, Banana, Onion, Tomato, and more.

---

## 📸 Screenshots

### Farmer Dashboard with AI Price Prediction
![Farmer Dashboard](docs/farmer-dashboard.png)

### Consumer Marketplace
![Marketplace](docs/marketplace.png)

### AI Price Prediction Feature
![Price Prediction](docs/price-prediction.png)

---

## 🚀 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Farmer only)
- `PUT /api/products/:id` - Update product (Farmer only)
- `DELETE /api/products/:id` - Delete product (Farmer only)

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create order
- `PUT /api/orders/:id` - Update order status

### Price Prediction (ML)
- `POST /api/price/predict-price` - Get AI price prediction
  ```json
  {
    "crop": "Paddy(Dhan)(Common)",
    "district": "Nalgonda"
  }
  ```

---

## 🛠️ Troubleshooting

### Common Issues

**MongoDB Connection Error:**
- Ensure MongoDB is running locally or check your connection string
- Verify MONGO_URI in `.env` file

**ML Service Not Working:**
- Make sure Python 3.8+ is installed
- Install all required packages: `pip install -r requirements.txt`
- Train the model first: `python train_xgboost_model.py`

**Port Already in Use:**
- Backend: Change PORT in `api/.env`
- Frontend: Vite will auto-assign a new port
- ML Service: Use `--port` flag: `uvicorn app:app --port 8001`

---

## 📝 Future Enhancements

- [ ] Real-time chat using Socket.io
- [ ] Payment gateway integration
- [ ] Mobile app (React Native)
- [ ] Advanced ML models (LSTM for time-series prediction)
- [ ] Weather-based crop recommendations
- [ ] Multi-language support
- [ ] Delivery tracking system

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🏆 Acknowledgments

- **Team Spartans** - Development Team
- **University of South Asia** - Hackathon Host
- **APMC Data Sources** - Agricultural market data
- Open source community for amazing libraries and tools

---

## 📧 Contact

For questions, feedback, or collaboration opportunities:
- Email: [bwaj239@gmail.com](mailto:bwaj239@gmail.com)
- GitHub: [github.com/ahadalireach/cropbridge](https://github.com/ahadalireach/cropbridge)

---

## 🌟 Show Your Support

If you find this project helpful, please give it a ⭐️ on GitHub!

---

> Built with ❤️ by Team Spartans | **Full Stack Web Development Hackathon** 
