import api from '../../api/axiosInstance.js';
import { setRoles } from '../actions/clientActions.js';

let rolesRequest = null;

const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const isValidRole = (role) => {
  if (
    role === null ||
    typeof role !== 'object' ||
    Array.isArray(role)
  ) {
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

const isRetryableError = (error) => {
  const status = error.response?.status;

  const isNetworkError =
    !error.response && Boolean(error.request);

  return (
    isNetworkError ||
    status === 408 ||
    status === 429 ||
    (status >= 500 && status <= 599)
  );
};

export const fetchRolesIfNeeded = () => (dispatch, getState) => {
  const cachedRoles = getState().client?.roles;

  if (Array.isArray(cachedRoles) && cachedRoles.length > 0) {
    return Promise.resolve(cachedRoles);
  }

  if (rolesRequest) {
    return rolesRequest;
  }

  rolesRequest = (async () => {
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        const response = await api.get('/roles');

        if (!Array.isArray(response.data)) {
          throw new Error('Invalid roles response.');
        }

        const validRoles = response.data.filter(isValidRole);

        const customerRole = validRoles.find(
          (role) => role.code === 'customer'
        );

        if (!customerRole) {
          throw new Error('Customer role not found.');
        }

        dispatch(setRoles(validRoles));

        return validRoles;
      } catch (error) {
        const isLastAttempt = attempt === 2;

        if (isLastAttempt || !isRetryableError(error)) {
          throw error;
        }

        await delay(attempt === 0 ? 1000 : 2000);
      }
    }

    throw new Error('Unable to load roles.');
  })().finally(() => {
    rolesRequest = null;
  });

  return rolesRequest;
};