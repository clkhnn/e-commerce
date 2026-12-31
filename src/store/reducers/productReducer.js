const initialState = {
  categories: [],
  productList: [],
  total: 0,
  limit: 25,
  offset: 0,
  filter: '',
  fetchState: 'NOT_FETCHED',
};

const validFetchStates = [
  'NOT_FETCHED',
  'FETCHING',
  'FETCHED',
  'FAILED',
];

const isNonNegativeInteger = (value) =>
  Number.isSafeInteger(value) && value >= 0;

function productReducer(state = initialState, action) {
  switch (action.type) {
    case 'SET_CATEGORIES':
      return Array.isArray(action.payload)
        ? { ...state, categories: action.payload }
        : state;

    case 'SET_PRODUCT_LIST':
      return Array.isArray(action.payload)
        ? { ...state, productList: action.payload }
        : state;

    case 'SET_TOTAL':
      return isNonNegativeInteger(action.payload)
        ? { ...state, total: action.payload }
        : state;

    case 'SET_FETCH_STATE':
      return validFetchStates.includes(action.payload)
        ? { ...state, fetchState: action.payload }
        : state;

    case 'SET_LIMIT':
      return Number.isSafeInteger(action.payload) && action.payload > 0
        ? { ...state, limit: action.payload }
        : state;

    case 'SET_OFFSET':
      return isNonNegativeInteger(action.payload)
        ? { ...state, offset: action.payload }
        : state;

    case 'SET_FILTER':
      return typeof action.payload === 'string'
        ? { ...state, filter: action.payload }
        : state;

    default:
      return state;
  }
}

export default productReducer;