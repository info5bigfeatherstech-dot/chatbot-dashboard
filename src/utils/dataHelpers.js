export function filterAndSortItems(
  items,
  {
    search = "",
    searchFields = [],
    filters = {},
    sortBy = "",
    sortOrder = "desc",
  },
) {
  let result = [...items];

  const query = search.trim().toLowerCase();
  if (query && searchFields.length > 0) {
    result = result.filter((item) =>
      searchFields.some((field) => {
        const val = item[field];
        return (
          val !== undefined &&
          val !== null &&
          String(val).toLowerCase().includes(query)
        );
      }),
    );
  }

  Object.entries(filters).forEach(([key, value]) => {
    if (value && value !== "all") {
      result = result.filter(
        (item) =>
          String(item[key]).toLowerCase() === String(value).toLowerCase(),
      );
    }
  });

  if (sortBy) {
    result.sort((a, b) => {
      const aVal = a[sortBy];
      const bVal = b[sortBy];
      if (aVal === bVal) return 0;
      if (aVal === undefined || aVal === null) return 1;
      if (bVal === undefined || bVal === null) return -1;

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
      }
      const comparison = String(aVal).localeCompare(String(bVal));
      return sortOrder === "asc" ? comparison : -comparison;
    });
  }

  return result;
}

export function paginateItems(items, page = 1, pageSize = 8) {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginated = items.slice(startIndex, startIndex + pageSize);

  return {
    items: paginated,
    page: safePage,
    pageSize,
    totalItems,
    totalPages,
  };
}
