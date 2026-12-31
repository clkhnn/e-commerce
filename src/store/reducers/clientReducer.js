const initialState = {
  user: {},
  addressList: [],
  creditCards: [],
  roles: [],
  theme: 'light',
  language: 'en',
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

const isValidRole = (role) => {
  if (!isPlainObject(role)) {
    return false;
  }

  const roleId = Number(role.id);

  return (
    Number.isSafeInteger(roleId) &&
    roleId > 0 &&
    typeof role.code === 'string' &&
    role.code.trim().length > 0 &&
    typeof role.name === 'string' &&
    role.name.trim().length > 0
  );
};

function clientReducer(state = initialState, action) {
  switch (action.type) {
    case 'SET_USER':
      return isPlainObject(action.payload)
        ? { ...state, user: action.payload }
        : state;

    case 'SET_ROLES':
      return (
        Array.isArray(action.payload) &&
        action.payload.every(isValidRole)
      )
        ? { ...state, roles: action.payload }
        : state;

    case 'SET_THEME': {
      if (
        typeof action.payload !== 'string' ||
        action.payload.trim().length === 0
      ) {
        return state;
      }

      return {
        ...state,
        theme: action.payload.trim(),
      };
    }

    case 'SET_LANGUAGE': {
      if (
        typeof action.payload !== 'string' ||
        action.payload.trim().length === 0
      ) {
        return state;
      }

      return {
        ...state,
        language: action.payload.trim(),
      };
    }

    default:
      return state;
  }
}

export default clientReducer;