const { httpGet } = require('./mock-http-interface');

const getArnieQuotes = async (urls) => {

  const promises = urls.map(async (url) => {
    try {
      const response = await httpGet(url);
      const body = JSON.parse(response.body);
  
      return response.status === 200
        ? { 'Arnie Quote': body.message }
        : { FAILURE: body.message };
  
    } catch (error) {
      return { FAILURE: error?.message || 'Unknown error' };
    }
  });

  const results = await Promise.all(promises);
  return results;
};

module.exports = {
  getArnieQuotes,
};
