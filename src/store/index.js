import {
  applyMiddleware,
  legacy_createStore as createStore,
} from 'redux';

import { thunk } from 'redux-thunk';
import { createLogger } from 'redux-logger';

import rootReducer from './reducers';

const middlewares = [thunk];

if (import.meta.env.DEV) {
  const logger = createLogger({
    collapsed: true,
    diff: false,

    actionTransformer: (action) => {
      const sensitiveActions = [
        'SET_USER',
        'SET_PAYMENT',
        'SET_ADDRESS',
      ];

      if (sensitiveActions.includes(action.type)) {
        return {
          ...action,
          payload: '[REDACTED]',
        };
      }

      return action;
    },

    stateTransformer: (state) => ({
      ...state,

      client: {
        ...state.client,
        user: '[REDACTED]',
        addressList: '[REDACTED]',
        creditCards: '[REDACTED]',
      },

      shoppingCart: {
        ...state.shoppingCart,
        payment: '[REDACTED]',
        address: '[REDACTED]',
      },
    }),
  });

  middlewares.push(logger);
}

const store = createStore(
  rootReducer,
  applyMiddleware(...middlewares)
);

export default store;