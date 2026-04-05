const sendSuccess = (res, statusCode, message, data, meta) => {
  const response = {
    status: 'success',
    message,
  };

  if (data) response.data = data;
  if (meta) response.meta = meta;

  return res.status(statusCode).json(response);
};

const buildPaginationMeta = (totalDocs, page, limit) => {
  const totalPages = Math.ceil(totalDocs / limit);

  return {
    page,
    limit,
    totalDocs,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
};

module.exports = { sendSuccess, buildPaginationMeta };