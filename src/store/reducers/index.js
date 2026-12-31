import { combineReducers } from 'redux';
import clientReducer from './clientReducer.js';
import productReducer from './productReducer.js';
import shoppingCartReducer from './shoppingCartReducer.js';

const rootReducer = combineReducers({
  client: clientReducer,
  product: productReducer,
  shoppingCart: shoppingCartReducer,
});

export default rootReducer;