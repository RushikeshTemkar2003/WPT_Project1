# 🚗 ParkEase - Smart Parking Management System

A modern web-based parking lot management solution that enables users to find, book, and manage parking spots efficiently while providing administrators with comprehensive management tools.

## ✨ Features

### For Users
- **Easy Registration & Login** - Quick account setup with vehicle management
- **Real-time Spot Availability** - Live updates on parking spot availability
- **Smart Booking System** - Book parking spots in advance or on-demand
- **Vehicle Management** - Add and manage multiple vehicles
- **Booking History** - Track all past and current bookings
- **Automatic Billing** - Hourly rate calculation with transparent pricing

### For Administrators
- **Dashboard Overview** - Real-time statistics and system monitoring
- **Parking Lot Management** - Add, edit, and manage parking facilities
- **Spot Management** - Configure parking spots with different types and floors
- **User Management** - Monitor users and manage account status
- **Booking Management** - View and manage all bookings across the system
- **Revenue Tracking** - Monitor earnings and usage statistics

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation

1. **Clone or Download** the repository
   ```bash
   git clone <repository-url>
   cd Parking-Lot-Management-main
   ```

2. **Open the application**
   - Simply open `index.html` in your web browser
   - Or serve using a local web server for better performance

### Default Credentials

**Admin Login:**
- Username: `admin`
- Password: `admin123`

**Test User Login:**
- Email: `user@email.com`
- Password: `password`

## 📁 Project Structure

```
Parking-Lot-Management-main/
├── index.html              # Landing page
├── app.js                  # Core application logic
├── styles.css              # Application styles
├── user-login.html         # User authentication
├── user-register.html      # User registration
├── user-dashboard.html     # User dashboard
├── user-book-parking.html  # Parking booking interface
├── user-bookings.html      # User booking management
├── user-history.html       # Booking history
├── user-vehicles.html      # Vehicle management
├── admin-login.html        # Admin authentication
├── admin-dashboard.html    # Admin dashboard
├── admin-lots.html         # Parking lot management
├── admin-spots.html        # Parking spot management
├── admin-users.html        # User management
├── admin-bookings.html     # Booking management
├── services.html           # Services information
└── about.html             # About page
```

## 🛠️ Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Storage:** LocalStorage for data persistence
- **Styling:** Custom CSS with responsive design
- **Icons:** Unicode emojis for visual elements

## 💡 Key Functionalities

### Data Management
- **LocalStorage Integration** - All data persists locally in the browser
- **Default Data Initialization** - Pre-populated with sample data for testing
- **Real-time Updates** - Instant synchronization across all interfaces

### Booking System
- **Spot Availability Check** - Prevents double booking
- **Automatic Time Tracking** - Entry and exit time management
- **Dynamic Pricing** - Hourly rate calculation based on parking duration
- **Status Management** - Active, completed, and cancelled booking states

### User Experience
- **Responsive Design** - Works on desktop and mobile devices
- **Intuitive Navigation** - Clear user flows for all operations
- **Real-time Statistics** - Live dashboard updates
- **Smooth Animations** - Enhanced user interface interactions

## 🔧 Configuration

### Adding New Parking Lots
1. Login as admin
2. Navigate to "Manage Lots"
3. Click "Add New Lot"
4. Fill in lot details (name, location, capacity, hourly rate)

### Managing Parking Spots
1. Access "Manage Spots" from admin dashboard
2. Add spots with specific floor and type configurations
3. Monitor spot occupancy in real-time

## 📊 Default Data

The system comes pre-configured with:
- **3 Parking Lots** with different capacities and rates
- **225 Parking Spots** across multiple floors and types
- **1 Test User** with sample vehicles and booking history
- **Sample Bookings** for demonstration purposes

## 🔒 Security Features

- **Session Management** - Secure user and admin sessions
- **Input Validation** - Client-side validation for all forms
- **Access Control** - Role-based access for users and administrators
- **Data Integrity** - Consistent data state management

## 🌟 Future Enhancements

- Payment gateway integration
- Mobile app development
- GPS-based navigation to parking spots
- Advanced reporting and analytics
- Email/SMS notifications
- Multi-language support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team

---

**ParkEase** - Making parking smarter, one spot at a time! 🅿️