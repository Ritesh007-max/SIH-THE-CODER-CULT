const app = require('../server/dist/app').default;
const prisma = require('../server/dist/config/database').default;

const ready = prisma.$connect();

module.exports = async (req, res) => {
  await ready;
  return app(req, res);
};
