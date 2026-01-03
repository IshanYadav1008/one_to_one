const express  = require ('express'); 
const router   = express.Router();
const User     = require('./../models/User');
const Profile  = require('./../models/Profile');

// Create User
router.post('/profile', async (req, res) => {

    const { bio, userId } = req.body;

    const profile = await Profile.create({
        bio,
        user: userId
    });

    // attach profile to user
    await User.findByIdAndUpdate(
        userId,
        { profile: profile._id },
        { new: true }
    );

    res.json(profile);
});

module.exports = router;