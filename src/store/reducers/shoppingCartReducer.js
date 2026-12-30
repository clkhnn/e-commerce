const initialState = {
  cart: [],
  payment: {},
  address: {},
};

const isPlainObject = (value) => {
  if (
    value === null ||
    typeof value !== 'object' ||
    Array.isArray(value)
  ) {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);

  return (
    prototype === Object.prototype ||
    prototype === null
  );
};

const isValidCartItem = (item) =>
  isPlainObject(item) &&
  Number.isSafeInteger(item.count) &&
  item.count > 0 &&
  isPlainObject(item.product);

function shoppingCartReducer(state = initialState, action) {
  switch (action.type) {
    case 'SET_CART':
      return (
        Array.isArray(action.payload) &&
        Array.from(action.payload).every(isValidCartItem)
      )
        ? { ...state, cart: action.payload }
        : state;

    case 'SET_PAYMENT':
      return isPlainObject(action.payload)
        ? { ...state, payment: action.payload }
        : state;

    case 'SET_ADDRESS':
      return isPlainObject(action.payload)
        ? { ...state, address: action.payload }
        : state;

    default:
      return state;
  }
}

export default shoppingCartReducer;