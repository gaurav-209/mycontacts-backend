const mongoose = require('mongoose')

const contactSchema = mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User",
  },
  name: {
    type: String,
    required: [true, 'Please add the contact name'],
  },
  email: {
    type: String,
    required: [true, 'Please add the email address'],
  },
  phone: {
    type: String,
    required: [true, 'Please add the phone number'],
  },
  company: String,
  jobTitle: String,
  address: String,
  city: String,
  state: String,
  country: String,
  postalCode: String,
  notes: String,
  birthday: Date,
  tags: [String],
  altPhone: String,
  website: String,
  linkedin: String,
  relationship: {
    type: String,
    enum: ['', 'family', 'friend', 'work', 'client', 'other'],
    default: '',
  },
  lastContacted: Date,
  isFavorite: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

module.exports = mongoose.model("Contact", contactSchema);
