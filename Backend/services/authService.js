const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const users = [];

const registerUser = async (name, email, password) => {
  const existingUser = users.find((user) => user.email === email);

  if (existingUser) {
    throw new Error('User already exists');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: Date.now(),
    name,
    email,
    password: hashedPassword,
  };

  users.push(newUser);

  return {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
  };
};

const loginUser = async (email, password) => {
  const user = users.find((user) => user.email === email);

  if (!user) {
    throw new Error('User not found');
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error('Invalid password');
  }

  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    'secretkey123',
    {
      expiresIn: '1h',
    },
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
};

module.exports = {
  registerUser,
  loginUser,
};
