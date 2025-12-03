const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const app = express();
const port = 3000;
app.use(cors());

// Middleware to parse JSON requests
app.use(express.json());
app.use('/images', express.static(path.join(__dirname, 'public/images')));

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/tourizio_db')
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

const destinationSchema = new mongoose.Schema({
id: String,
title: String,
description: String,
imageUrl: String,
price: Number,
rating: Number,
lat: Number,
lon: Number,
bestTimeToVisit: String,
category: String,
activities: [String],
gallery: [String]
}, {
    timestamps: true
});
const Destination = mongoose.model('Destination', destinationSchema);

const bookingSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    date: Date,
    numberOfPeople: Number,
    destinationId: String,
    totalPrice: Number,
    status: { type: String, default: 'Confirmed' },
    createdAt: { type: Date, default: Date.now }
});
const Booking = mongoose.model('Booking', bookingSchema);

const grievanceSchema = new mongoose.Schema({
    name: String,
    email: String,
    subject: String,
    message: String,
    submittedAt: { type: Date, default: Date.now }
});
const Grievance = mongoose.model('Grievance', grievanceSchema);

// 1. Define the Structure
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    wishlist: [{ type: String }]
});
const User = mongoose.model('User', userSchema);

//1. Sign Up
app.post('/api/auth/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        
        // Check if user exists
     // Encrypt password
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({ name, email, password: hashedPassword, wishlist: [] });
        await newUser.save();

        res.status(201).json({ 
            message: 'User created successfully', 
            user: { id: newUser._id, name: newUser.name, email: newUser.email } 
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Login
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        res.json({ 
            message: 'Login successful', 
            user: { id: user._id, name: user.name, email: user.email, wishlist: user.wishlist } 
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- USER DATA ROUTES ---

// 3. Get User's Bookings
app.get('/api/users/:userId/bookings', async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. Add to Wishlist
app.post('/api/users/:userId/wishlist', async (req, res) => {
    try {
        const { destinationId } = req.body;
        const user = await User.findById(req.params.userId);
        
        if (!user.wishlist.includes(destinationId)) {
            user.wishlist.push(destinationId);
            await user.save();
        }
        res.json(user.wishlist);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 5. Remove from Wishlist
app.delete('/api/users/:userId/wishlist/:destId', async (req, res) => {
    try {
        const user = await User.findById(req.params.userId);
        user.wishlist = user.wishlist.filter(id => id !== req.params.destId);
        await user.save();
        res.json(user.wishlist);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// API endpoint to get all destinations
app.get('/api/destinations', async (req, res) => {
    try {
        const destinations = await Destination.find();
        res.json(destinations);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// API endpoint to get a single destination by ID
app.get('/api/destinations/:id', async (req, res) => {
    try {
        const destination = await Destination.findOne({ id:req.params.id });
        if (destination) {
            res.json(destination);       
        } else {
            res.status(404).json({ message: 'Destination not found' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
app.get('/api/seed',async(req,res)=>{
    try{
        const jsonData=require('./kerala-destinations-details.json');
        await Destination.deleteMany({});
        await Destination.insertMany(jsonData);
        res.send('Database Seeded Successfully with JSON Data!');
    }catch(err){
        res.status(500).send('Error seeding database: ' + err.message);
    }
});

app.post('/api/bookings', async (req, res) => {
    try {
        const newBooking = new Booking(req.body);
        const savedBooking = await newBooking.save();
        console.log('New Booking Saved:', savedBooking);
        res.status(201).json({ message: 'Booking successful!', data: savedBooking });
    } catch (err) {
        res.status(500).json({ message: 'Booking failed', error: err.message });
    }
});

// GET: View all bookings (Optional, useful for admin demo)
app.get('/api/bookings', async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- Grievance Routes ---

// POST: Submit a grievance/contact form
app.post('/api/grievances', async (req, res) => {
    try {
        const newGrievance = new Grievance(req.body);
        await newGrievance.save();
        console.log('New Grievance:', newGrievance);
        res.status(201).json({ message: 'Grievance submitted!', data: newGrievance });
    } catch (err) {
        res.status(500).json({ message: 'Submission failed', error: err.message });
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});