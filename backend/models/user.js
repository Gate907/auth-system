// In-memory user storage
let users = [];
let currentId = 1;

class UserStore {
  static async create(userData) {
    const user = {
      id: currentId++,
      email: userData.email,
      password: userData.password,
      name: userData.name,
      createdAt: new Date()
    };
    
    users.push(user);
    return user;
  }

  static async findByEmail(email) {
    return users.find(user => user.email === email);
  }

  static async findById(id) {
    return users.find(user => user.id === parseInt(id));
  }

  static async getAll() {
    return users.map(user => ({
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt
    }));
  }

  static async updateById(id, updateData) {
    const userIndex = users.findIndex(user => user.id === parseInt(id));
    if (userIndex === -1) return null;
    
    users[userIndex] = { ...users[userIndex], ...updateData };
    return users[userIndex];
  }

  static async deleteById(id) {
    const userIndex = users.findIndex(user => user.id === parseInt(id));
    if (userIndex === -1) return false;
    
    users.splice(userIndex, 1);
    return true;
  }

  // Helper method to get user without password
  static sanitizeUser(user) {
    if (!user) return null;
    const { password, ...sanitizedUser } = user;
    return sanitizedUser;
  }
}

module.exports = UserStore;