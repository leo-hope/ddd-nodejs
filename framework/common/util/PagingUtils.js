const PagingUtils = {
  getOffset(pageNum, pageSize) {
    return pageSize * (pageNum - 1);
  },

  getPages(total, pageSize) {
    if (!total || !pageSize) return 0;
    return Math.ceil(total / pageSize);
  },
};

module.exports = PagingUtils;
