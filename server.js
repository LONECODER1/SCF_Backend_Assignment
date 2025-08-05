const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./src/models/User');
const app = express();
app.use(express.json());

app.use(cors());

const dotenv = require('dotenv');
dotenv.config();
const port = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URL)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error(err));

// Login Route
// app.post('/api/login', async (req, res) => {
//     const { email, password } = req.body;

//     if (!email || !password)
//         return res.status(400).json({ message: 'Email and password are required' });

//     let intern = await User.findOne({ email });

//     if (!intern) {
//         const namePart = email.split('@')[0];
//         intern = new User({
//             name: namePart.charAt(0).toUpperCase() + namePart.slice(1),
//             email,
//             referralCode: namePart + '2025',
//             amountRaised: 0
//         });

//         await intern.save();
//     }

//     res.json(intern);
// });


// Insert dummy data only once
app.post('/api/seed', async (req, res) => {
    const count = await User.countDocuments();
    if (count > 0) return res.send('Already seeded');

    const users = [
        { name: "Aditya Gupta", referralCode: "ADI123", amountRaised: 7500 },
        { name: "Vikram Patel", referralCode: "VIKRA500", amountRaised: 10300 },
        { name: "Rohan Singh", referralCode: "ROHANX", amountRaised: 8900 },
        { name: "Kavya Mehta", referralCode: "KAVYA99", amountRaised: 6200 },
        { name: "Shivam Kumar", referralCode: "SHIVAM6969", amountRaised: 1300 },
        { name: "Faizan Khan", referralCode: "FAIZ500", amountRaised: 300 },
        { name: "Tanishq Jain", referralCode: "TANISHQ500", amountRaised: 1500 },
        { name: "Yash Bansal", referralCode: "YASH6969", amountRaised: 3000 },
        { name: "Ayush Singh", referralCode: "AYU000", amountRaised: 100 },
        { name: "Sneha Iyer", referralCode: "SNEHA07", amountRaised: 4550 },
    ];

    await User.insertMany(users);
    res.send('Dummy users inserted');
});

// Leaderboard route
app.get('/api/leaderboard', async (req, res) => {
    const users = await User.find().sort({ amountRaised: -1 });
    res.json(users);
});

app.get('/api/total', async (req, res) => {
    try {
        const users = await User.find(); 
        const total = users.reduce((sum, user) => sum + (user.amountRaised || 0), 0);
        res.json({ totalDonations: total });
    } catch (error) {
        console.error('Error fetching total donations:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// SignUp route
// app.post('/api/signup', async (req, res) => {
//     const { name, email, password } = req.body;

//     if (!name || !email || !password) {
//         return res.status(400).json({ message: 'Name, email, and password are required' });
//     }

//     try {
//         const existingUser = await User.findOne({ email });
//         if (existingUser) {
//             return res.status(409).json({ message: 'User already exists' });
//         }

//         const namePart = name.toLowerCase().replace(/\s+/g, '');
//         const referralCode = namePart + '2025';

//         const newUser = new User({
//             name,
//             email,
//             password, // Note: for real app, hash this
//             referralCode,
//             amountRaised: 0,
//             currentLevel: 'New Intern'
//         });

//         await newUser.save();
//         res.status(201).json(newUser);
//     } catch (error) {
//         console.error('Signup error:', error);
//         res.status(500).json({ message: 'Server error during signup' });
//     }
// });

app.listen(port, () => {
    console.log(`Server running on ${port}`);
});
