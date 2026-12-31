const REDACTED = '[REDACTED]';

const sensitiveActionTypes = new Set([
  'SET_USER',
  'SET_CART',
  'SET_PAYMENT',
  'SET_ADDRESS',
]);

export const sanitizeLoggerAction = (action) => {
  if (
    !action ||
    typeof action !== 'object' ||
    Array.isArray(action)
  ) {
    return action;
  }

  if (sensitiveActionTypes.has(action.type)) {
    return {
      ...action,
      payload: REDACTED,
    };
  }

  return action;
};

export const sanitizeLoggerState = (state) => {
  if (
    !state ||
    typeof state !== 'object' ||
    Array.isArray(state)
  ) {
    return state;
  }

  return {
    ...state,

    client: {
      ...(state.client ?? {}),
      user: REDACTED,
      addressList: REDACTED,
      creditCards: REDACTED,
    },

    shoppingCart: {
      ...(state.shoppingCart ?? {}),
      cart: REDACTED,
      payment: REDACTED,
      address: REDACTED,
    },
  };
};