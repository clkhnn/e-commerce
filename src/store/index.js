import {
  applyMiddleware,
  legacy_createStore as createStore,
} from 'redux';
import { thunk } from 'redux-thunk';
import { createLogger } from 'redux-logger';
import rootReducer from './reducers';
import {
  sanitizeLoggerAction,
  sanitizeLoggerState,
} from './loggerSanitizers';

const middlewares = [thunk];

if (import.meta.env.DEV) {
  const logger = createLogger({
    collapsed: true,
    diff: false,
    actionTransformer: sanitizeLoggerAction,
    stateTransformer: sanitizeLoggerState,
  });

  middlewares.push(logger);
}

const store = createStore(
  rootReducer,
  applyMiddleware(...middlewares)
);

export default store;