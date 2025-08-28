interface ObjectSearch {
  keyword: string;
  regex?: RegExp;
}
const objectSearchHelper = (query: Record<string, any>): ObjectSearch => {
  const objectSearch: ObjectSearch = {
    keyword: "",
  };

  if (query.keyword) {
    objectSearch.keyword = query.keyword;
    const regex = new RegExp(objectSearch.keyword, "i");
    objectSearch.regex = regex;
  }

  return objectSearch;
};

export default objectSearchHelper;