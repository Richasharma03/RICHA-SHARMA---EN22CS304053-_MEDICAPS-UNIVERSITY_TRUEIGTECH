function generateToken(user) {
  
  return `${user.id}-${user.role}-token`;
}

function verifyToken(token) {
  if (!token) return null;

  const parts = token.split("-");
  if (parts.length < 3) return null;

  return {
    id: parts[0],
    role: parts[1]
  };
}

module.exports = {
  generateToken,
  verifyToken
};
