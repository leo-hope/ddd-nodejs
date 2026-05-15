class PagingQuery {
  constructor() {
    this.pageNum = 1;
    this.pageSize = 20;
  }

  adjustIfNecessary(defaultPageNum, defaultPageSize, maxPageNum) {
    if (this.pageNum == null) this.pageNum = defaultPageNum || 1;
    if (this.pageSize == null) this.pageSize = defaultPageSize || 20;
    if (maxPageNum && this.pageNum > maxPageNum) this.pageNum = maxPageNum;
  }
}

module.exports = PagingQuery;
