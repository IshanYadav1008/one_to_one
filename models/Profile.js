const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  bio: {
    type: String
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
});

const Profile  = mongoose.model('Profile', profileSchema);
module.exports = Profile;