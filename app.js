
// Initialize default data
function initializeData() {
    // Check if data exists
    if (!localStorage.getItem('parkingLots')) {
        const defaultLots = [
            {
                id: 'LOT001',
                name: 'Downtown Plaza',
                location: '123 Main Street',
                totalSpots: 50,
                rate: 50,
                status: 'Active'
            },
            {
                id: 'LOT002',
                name: 'City Center Mall',
                location: '456 Oak Avenue',
                totalSpots: 75,
                rate: 40,
                status: 'Active'
            },
            {
                id: 'LOT003',
                name: 'West End Complex',
                location: '789 Pine Road',
                totalSpots: 100,
                rate: 30,
                status: 'Active'
            }
        ];
        localStorage.setItem('parkingLots', JSON.stringify(defaultLots));
    }

    if (!localStorage.getItem('parkingSpots')) {
        const defaultSpots = generateDefaultSpots();
        localStorage.setItem('parkingSpots', JSON.stringify(defaultSpots));
    }

    if (!localStorage.getItem('users')) {
        const defaultUsers = [
            {
                id: 'U001',
                name: 'Asif Jamal',
                email: 'user@email.com',
                password: 'password',
                phone: '9876543210',
                vehicles: [
                    { plate: 'MH12AB1234', type: 'Sedan', color: 'Black', brand: 'Honda' },
                    { plate: 'MH14CD5678', type: 'SUV', color: 'White', brand: 'Toyota' }
                ],
                totalBookings: 5,
                totalSpent: 850,
                status: 'Active'
            }
        ];
        localStorage.setItem('users', JSON.stringify(defaultUsers));
    }

    if (!localStorage.getItem('bookings')) {
        const defaultBookings = [
            {
                id: 'BK001',
                userId: 'U001',
                vehicle: 'MH12AB1234',
                lotId: 'LOT001',
                spotId: 'PS001',
                entryTime: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
                exitTime: null,
                amount: 50,
                status: 'Active'
            }
        ];
        localStorage.setItem('bookings', JSON.stringify(defaultBookings));
    }

    if (!localStorage.getItem('admin')) {
        const admin = {
            username: 'admin',
            password: 'admin123'
        };
        localStorage.setItem('admin', JSON.stringify(admin));
    }
}

// Generate default parking spots
function generateDefaultSpots() {
    const spots = [];
    const lots = ['LOT001', 'LOT002', 'LOT003'];
    const floors = ['Ground Floor', 'First Floor', 'Second Floor'];
    const types = ['Regular', 'Disabled', 'Electric Vehicle', 'Two Wheeler'];
    let spotId = 1;

    lots.forEach((lotId, lotIndex) => {
        const numSpots = lotIndex === 0 ? 50 : lotIndex === 1 ? 75 : 100;
        for (let i = 0; i < numSpots; i++) {
            const floor = floors[Math.floor(i / 20)];
            const type = i % 10 === 0 ? 'Disabled' : i % 15 === 0 ? 'Electric Vehicle' : 'Regular';
            const spotNumber = `${String.fromCharCode(65 + Math.floor(i / 10))}-${(i % 10) + 101}`;
            
            spots.push({
                id: `PS${String(spotId).padStart(3, '0')}`,
                lotId: lotId,
                spotNumber: spotNumber,
                floor: floor,
                type: type,
                status: i < 5 && lotIndex === 0 ? 'Occupied' : 'Available',
                currentVehicle: i < 5 && lotIndex === 0 ? `MH12AB${1234 + i}` : null
            });
            spotId++;
        }
    });

    return spots;
}

// Get data from localStorage
function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

// Save data to localStorage
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// User Authentication
function loginUser(email, password) {
    const users = getData('users');
    const user = users.find(u => u.email === email && u.password === password && u.status === 'Active');
    if (user) {
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        return true;
    }
    return false;
}

// Admin Authentication
function loginAdmin(username, password) {
    const admin = JSON.parse(localStorage.getItem('admin'));
    if (admin && admin.username === username && admin.password === password) {
        sessionStorage.setItem('isAdmin', 'true');
        return true;
    }
    return false;
}

// Logout
function logout() {
    sessionStorage.removeItem('currentUser');
    sessionStorage.removeItem('isAdmin');
    window.location.href = 'index.html';
}

// Check if user is logged in
function isLoggedIn() {
    return sessionStorage.getItem('currentUser') !== null;
}

// Check if admin is logged in
function isAdminLoggedIn() {
    return sessionStorage.getItem('isAdmin') === 'true';
}

// Get current user
function getCurrentUser() {
    return JSON.parse(sessionStorage.getItem('currentUser'));
}

// Get statistics
function getStatistics() {
    const lots = getData('parkingLots');
    const spots = getData('parkingSpots');
    const bookings = getData('bookings');

    const totalLots = lots.length;
    const totalSpots = spots.length;
    const occupiedSpots = spots.filter(s => s.status === 'Occupied').length;
    const availableSpots = totalSpots - occupiedSpots;
    const activeBookings = bookings.filter(b => b.status === 'Active').length;

    return {
        totalLots,
        totalSpots,
        occupiedSpots,
        availableSpots,
        activeBookings
    };
}

// Load home page statistics
function loadHomeStats() {
    const stats = getStatistics();
    
    const elements = {
        totalLots: document.getElementById('totalLots'),
        totalSpots: document.getElementById('totalSpots'),
        occupiedSpots: document.getElementById('occupiedSpots'),
        availableSpots: document.getElementById('availableSpots')
    };

    // Animate numbers
    Object.keys(elements).forEach(key => {
        if (elements[key]) {
            animateNumber(elements[key], 0, stats[key], 1000);
        }
    });
}

// Animate number counting
function animateNumber(element, start, end, duration) {
    const startTime = Date.now();
    
    function update() {
        const now = Date.now();
        const progress = Math.min((now - startTime) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    update();
}

// User Management Functions
function registerUser(userData) {
    const users = getData('users');
    const exists = users.some(u => u.email === userData.email);
    
    if (exists) {
        return { success: false, message: 'Email already registered' };
    }

    const newUser = {
        id: `U${String(users.length + 1).padStart(3, '0')}`,
        name: userData.name,
        email: userData.email,
        password: userData.password,
        phone: userData.phone,
        vehicles: [],
        totalBookings: 0,
        totalSpent: 0,
        status: 'Active'
    };

    users.push(newUser);
    saveData('users', users);
    return { success: true, message: 'Registration successful' };
}

function addVehicle(userId, vehicleData) {
    const users = getData('users');
    const user = users.find(u => u.id === userId);
    
    if (user) {
        user.vehicles.push(vehicleData);
        saveData('users', users);
        return { success: true, message: 'Vehicle added successfully' };
    }
    
    return { success: false, message: 'User not found' };
}

function removeVehicle(userId, plate) {
    const users = getData('users');
    const user = users.find(u => u.id === userId);
    
    if (user) {
        user.vehicles = user.vehicles.filter(v => v.plate !== plate);
        saveData('users', users);
        return { success: true, message: 'Vehicle removed successfully' };
    }
    
    return { success: false, message: 'User not found' };
}

// Booking Functions
function createBooking(bookingData) {
    const bookings = getData('bookings');
    const spots = getData('parkingSpots');
    
    const spot = spots.find(s => s.id === bookingData.spotId);
    if (!spot || spot.status === 'Occupied') {
        return { success: false, message: 'Spot not available' };
    }

    const newBooking = {
        id: `BK${String(bookings.length + 1).padStart(3, '0')}`,
        userId: bookingData.userId,
        vehicle: bookingData.vehicle,
        lotId: bookingData.lotId,
        spotId: bookingData.spotId,
        entryTime: new Date().toISOString(),
        exitTime: null,
        amount: 0,
        status: 'Active'
    };

    bookings.push(newBooking);
    saveData('bookings', bookings);

    // Update spot status
    spot.status = 'Occupied';
    spot.currentVehicle = bookingData.vehicle;
    saveData('parkingSpots', spots);

    return { success: true, message: 'Booking created successfully', bookingId: newBooking.id };
}

function completeBooking(bookingId) {
    const bookings = getData('bookings');
    const spots = getData('parkingSpots');
    const users = getData('users');
    const lots = getData('parkingLots');
    
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking || booking.status !== 'Active') {
        return { success: false, message: 'Booking not found or already completed' };
    }

    const exitTime = new Date();
    const entryTime = new Date(booking.entryTime);
    const hours = Math.ceil((exitTime - entryTime) / (1000 * 60 * 60));
    
    const lot = lots.find(l => l.id === booking.lotId);
    const amount = hours * lot.rate;

    booking.exitTime = exitTime.toISOString();
    booking.amount = amount;
    booking.status = 'Completed';
    saveData('bookings', bookings);

    // Update spot status
    const spot = spots.find(s => s.id === booking.spotId);
    if (spot) {
        spot.status = 'Available';
        spot.currentVehicle = null;
        saveData('parkingSpots', spots);
    }

    // Update user stats
    const user = users.find(u => u.id === booking.userId);
    if (user) {
        user.totalBookings++;
        user.totalSpent += amount;
        saveData('users', users);
    }

    return { success: true, message: 'Booking completed', amount: amount };
}

// Admin Functions
function addParkingLot(lotData) {
    const lots = getData('parkingLots');
    
    const newLot = {
        id: `LOT${String(lots.length + 1).padStart(3, '0')}`,
        name: lotData.name,
        location: lotData.location,
        totalSpots: lotData.totalSpots,
        rate: lotData.rate,
        status: 'Active'
    };

    lots.push(newLot);
    saveData('parkingLots', lots);
    return { success: true, message: 'Parking lot added successfully' };
}

function deleteParkingLot(lotId) {
    let lots = getData('parkingLots');
    lots = lots.filter(l => l.id !== lotId);
    saveData('parkingLots', lots);
    return { success: true, message: 'Parking lot deleted successfully' };
}

function addParkingSpot(spotData) {
    const spots = getData('parkingSpots');
    
    const newSpot = {
        id: `PS${String(spots.length + 1).padStart(3, '0')}`,
        lotId: spotData.lotId,
        spotNumber: spotData.spotNumber,
        floor: spotData.floor,
        type: spotData.type,
        status: 'Available',
        currentVehicle: null
    };

    spots.push(newSpot);
    saveData('parkingSpots', spots);
    return { success: true, message: 'Parking spot added successfully' };
}

function blockUser(userId) {
    const users = getData('users');
    const user = users.find(u => u.id === userId);
    
    if (user) {
        user.status = 'Blocked';
        saveData('users', users);
        return { success: true, message: 'User blocked successfully' };
    }
    
    return { success: false, message: 'User not found' };
}

function unblockUser(userId) {
    const users = getData('users');
    const user = users.find(u => u.id === userId);
    
    if (user) {
        user.status = 'Active';
        saveData('users', users);
        return { success: true, message: 'User unblocked successfully' };
    }
    
    return { success: false, message: 'User not found' };
}

// Initialize data on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeData();
    
    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});



// Export functions for use in other files
window.ParkEase = {
    loginUser,
    loginAdmin,
    logout,
    isLoggedIn,
    isAdminLoggedIn,
    getCurrentUser,
    getStatistics,
    loadHomeStats,
    registerUser,
    addVehicle,
    removeVehicle,
    createBooking,
    completeBooking,
    addParkingLot,
    deleteParkingLot,
    addParkingSpot,
    blockUser,
    unblockUser,
    getData,
    saveData
};