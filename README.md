# Traffic Department Appointment Booking System

A full-stack MERN (MongoDB, Express, React, Node.js) web application that allows citizens to book appointments for learner's licence tests and driver's licence tests online, eliminating long queues and reducing wait times at government traffic offices.

## 🌟 Features

- **Online Appointment Booking** - Book learner's and driver's test appointments from anywhere
- **Bilingual Support** - Available in English and Southern Sesotho
- **Document Upload** - Upload required documents directly through the system
- **Real-time Availability** - Check available time slots before booking
- **Instant Confirmation** - Receive booking reference immediately
- **Mobile Responsive** - Works seamlessly on all devices
- **Contact System** - Easy communication with traffic department

## 🎯 Problem Solved

This system addresses the critical issue where citizens waste time, money, and energy standing in long queues at traffic offices, often to find services unavailable due to network or electricity issues. Our solution provides:

- ✅ Time savings - No physical queues
- ✅ Convenience - Book from home
- ✅ Transparency - Know availability before visiting
- ✅ Reduced office congestion
- ✅ Better resource allocation

## 🚀 Tech Stack

### Frontend
- **React** - UI library
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Router** - Navigation

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Multer** - File uploads
- **JWT** - Authentication

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn
- Git

## 🔧 Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/traffic-appointment-system.git
cd traffic-appointment-system
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../client
npm install
```

### 4. Environment Variables

Create a `.env` file in the `server` directory:

```bash
cd ../server
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/traffic-db
JWT_SECRET=your_secure_random_string_here
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### 5. Start MongoDB

```bash
# On Ubuntu/Debian
sudo systemctl start mongod

# On macOS
brew services start mongodb-community

# On Windows
net start MongoDB
```

### 6. Run the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 📁 Project Structure

```
traffic-appointment-system/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # Context providers
│   │   ├── translations/  # Language files
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── public/
│   └── package.json
│
├── server/                # Node.js backend
│   ├── config/           # Configuration files
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Custom middleware
│   ├── uploads/          # Uploaded files
│   ├── server.js         # Server entry point
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🎨 Color Scheme

- **Primary Green:** #2D6A4F
- **Secondary Green:** #52B788
- **Orange Accent:** #FF6B35
- **White:** #FFFFFF
- **Text Dark:** #1B4332

## 📱 Pages

1. **Home** - Overview of services and benefits
2. **About Us** - Information about the traffic department
3. **Make an Appointment** - Main booking interface
4. **Contact Us** - Contact form for inquiries
5. **FAQs** - Frequently asked questions

## 🔐 Security Features

- Environment variables for sensitive data
- Input validation and sanitization
- File type and size restrictions
- Secure file upload handling
- CORS protection
- MongoDB injection prevention

## 📦 API Endpoints

### Appointments
- `POST /api/appointments` - Create new appointment
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get single appointment
- `GET /api/appointments/check-availability` - Check slot availability
- `PATCH /api/appointments/:id/status` - Update appointment status
- `DELETE /api/appointments/:id` - Delete appointment

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages
- `GET /api/contact/:id` - Get single message
- `PATCH /api/contact/:id` - Update message status
- `DELETE /api/contact/:id` - Delete message

## 🚀 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions to:
- Vercel + Render
- Railway
- DigitalOcean
- AWS

## 🧪 Testing

```bash
# Run backend tests
cd server
npm test

# Run frontend tests
cd client
npm test
```

## 📝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🐛 Known Issues

- File upload size limited to 5MB
- Eye test booking feature requires additional integration

## 🔮 Future Enhancements

- [ ] Payment gateway integration
- [ ] SMS notifications
- [ ] Email confirmations
- [ ] Admin dashboard
- [ ] Appointment rescheduling
- [ ] Calendar integration
- [ ] Queue number system
- [ ] Multi-language support (add isiZulu)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

Ntebaleng Letaoana

## 🙏 Acknowledgments

- Traffic Department for problem identification
- Citizens who provided feedback
- Open source community

## 📞 Support

For support, email ntebalengelsie@gmail.com or create an issue in this repository.

## 🌍 Languages

- English
- Southern Sesotho (Sesotho sa Free State)
- isiZulu (Coming soon)

---

**Made with ❤️ for safer roads and better service delivery**