const fs = require('fs');
const path = require('path');
const { getMongoStatus } = require('../config/db');

const User = require('../models/User');
const Service = require('../models/Service');
const Booking = require('../models/Booking');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'db_fallback.json');

const initLocalDb = () => {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ users: [], services: [], bookings: [] }, null, 2));
  }
};

const readLocalDb = () => {
  initLocalDb();
  try {
    const data = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading fallback database:', error);
    return { users: [], services: [], bookings: [] };
  }
};

const writeLocalDb = (data) => {
  initLocalDb();
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error writing fallback database:', error);
  }
};

const generateId = () => {
  return Array.from({ length: 24 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
};

const dbEngine = {
  users: {
    find: async (query = {}) => {
      if (getMongoStatus()) return User.find(query);
      const db = readLocalDb();
      return db.users.filter(u => {
        return Object.keys(query).every(key => u[key] === query[key]);
      });
    },
    findOne: async (query = {}) => {
      if (getMongoStatus()) return User.findOne(query);
      const db = readLocalDb();
      return db.users.find(u => {
        return Object.keys(query).every(key => u[key] === query[key]);
      }) || null;
    },
    findById: async (id) => {
      if (getMongoStatus()) return User.findById(id);
      const db = readLocalDb();
      return db.users.find(u => u._id === id) || null;
    },
    create: async (data) => {
      if (getMongoStatus()) {
        const newUser = new User(data);
        return newUser.save();
      }
      const db = readLocalDb();
      const newUser = {
        _id: generateId(),
        ...data,
        createdAt: new Date().toISOString()
      };
      db.users.push(newUser);
      writeLocalDb(db);
      return newUser;
    }
  },

  services: {
    find: async (query = {}) => {
      if (getMongoStatus()) return Service.find(query);
      const db = readLocalDb();
      return db.services.filter(s => {
        return Object.keys(query).every(key => s[key] === query[key]);
      });
    },
    findById: async (id) => {
      if (getMongoStatus()) return Service.findById(id);
      const db = readLocalDb();
      return db.services.find(s => s._id === id) || null;
    },
    create: async (data) => {
      if (getMongoStatus()) {
        const newService = new Service(data);
        return newService.save();
      }
      const db = readLocalDb();
      const newService = {
        _id: generateId(),
        ...data,
        createdAt: new Date().toISOString()
      };
      db.services.push(newService);
      writeLocalDb(db);
      return newService;
    },
    findByIdAndUpdate: async (id, updateData) => {
      if (getMongoStatus()) return Service.findByIdAndUpdate(id, updateData, { new: true });
      const db = readLocalDb();
      const serviceIdx = db.services.findIndex(s => s._id === id);
      if (serviceIdx === -1) return null;
      db.services[serviceIdx] = { ...db.services[serviceIdx], ...updateData };
      writeLocalDb(db);
      return db.services[serviceIdx];
    },
    findByIdAndDelete: async (id) => {
      if (getMongoStatus()) return Service.findByIdAndDelete(id);
      const db = readLocalDb();
      const serviceIdx = db.services.findIndex(s => s._id === id);
      if (serviceIdx === -1) return null;
      const deleted = db.services.splice(serviceIdx, 1)[0];
      writeLocalDb(db);
      return deleted;
    }
  },

  bookings: {
    find: async (query = {}) => {
      if (getMongoStatus()) {
        return Booking.find(query).populate('services').sort({ createdAt: -1 });
      }
      const db = readLocalDb();
      let list = db.bookings.filter(b => {
        return Object.keys(query).every(key => {
          if (key === 'userId') {
            return b.userId === query.userId;
          }
          return b[key] === query[key];
        });
      });
      // Populate services references
      list = list.map(b => {
        const populatedServices = (b.services || []).map(sId => 
          db.services.find(s => s._id === sId)
        ).filter(Boolean);
        return { ...b, services: populatedServices };
      });
      // Sort newest first
      return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    findOne: async (query = {}) => {
      if (getMongoStatus()) {
        return Booking.findOne(query).populate('services');
      }
      const db = readLocalDb();
      const found = db.bookings.find(b => {
        return Object.keys(query).every(key => b[key] === query[key]);
      });
      if (!found) return null;
      const populatedServices = (found.services || []).map(sId => 
        db.services.find(s => s._id === sId)
      ).filter(Boolean);
      return { ...found, services: populatedServices };
    },
    findById: async (id) => {
      if (getMongoStatus()) {
        return Booking.findById(id).populate('services');
      }
      const db = readLocalDb();
      const found = db.bookings.find(b => b._id === id);
      if (!found) return null;
      const populatedServices = (found.services || []).map(sId => 
        db.services.find(s => s._id === sId)
      ).filter(Boolean);
      return { ...found, services: populatedServices };
    },
    create: async (data) => {
      if (getMongoStatus()) {
        const newBooking = new Booking(data);
        return (await newBooking.save()).populate('services');
      }
      const db = readLocalDb();
      const newBooking = {
        _id: generateId(),
        status: data.status || 'Pending',
        ...data,
        statusHistory: data.statusHistory || [
          { status: data.status || 'Pending', timestamp: new Date().toISOString(), note: 'Booking created.' }
        ],
        createdAt: new Date().toISOString()
      };
      db.bookings.push(newBooking);
      writeLocalDb(db);
      
      const populatedServices = (newBooking.services || []).map(sId => 
        db.services.find(s => s._id === sId)
      ).filter(Boolean);
      return { ...newBooking, services: populatedServices };
    },
    findByIdAndUpdate: async (id, updateData) => {
      if (getMongoStatus()) {
        return Booking.findByIdAndUpdate(id, updateData, { new: true }).populate('services');
      }
      const db = readLocalDb();
      const bookingIdx = db.bookings.findIndex(b => b._id === id);
      if (bookingIdx === -1) return null;
      
      const current = db.bookings[bookingIdx];
      let newHistory = current.statusHistory || [];
      
      if (updateData.status && updateData.status !== current.status) {
        newHistory = [...newHistory, {
          status: updateData.status,
          timestamp: new Date().toISOString(),
          note: updateData.adminNotes || `Status updated to ${updateData.status}`
        }];
      }
      
      db.bookings[bookingIdx] = { 
        ...current, 
        ...updateData,
        statusHistory: newHistory
      };
      
      writeLocalDb(db);
      const updated = db.bookings[bookingIdx];
      const populatedServices = (updated.services || []).map(sId => 
        db.services.find(s => s._id === sId)
      ).filter(Boolean);
      return { ...updated, services: populatedServices };
    }
  }
};

module.exports = dbEngine;
