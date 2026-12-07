const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']); // Force Google and Cloudflare DNS

const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const connUri = process.env.MONGODB_URI;
console.log('Testing connection with custom DNS to:', connUri);

mongoose.connect(connUri, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log('SUCCESS: Connected to MongoDB Atlas with custom DNS!');
    process.exit(0);
  })
  .catch(err => {
    console.error('FAILURE: Could not connect even with custom DNS.');
    console.error(err);
    process.exit(1);
  });
