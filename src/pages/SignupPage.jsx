import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { fetchRolesIfNeeded } from '../store/thunks/clientThunks';
import api from '../api/axiosInstance';

function isValidTurkishIban(value) {
  if (typeof value !== 'string') return false;

  const iban = value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();

  if (!/^TR\d{7}0[A-Z0-9]{16}$/.test(iban)) {
    return false;
  }

  const rearranged = `${iban.slice(4)}${iban.slice(0, 4)}`;

  let remainder = 0;

  for (const character of rearranged) {
    const numericValue = /[A-Z]/.test(character)
      ? String(character.charCodeAt(0) - 55)
      : character;

    for (const digit of numericValue) {
      remainder = (remainder * 10 + Number(digit)) % 97;
    }
  }

  return remainder === 1;
}

function SignupPage() {
  const dispatch = useDispatch();
  const roles = useSelector((state) => state.client.roles);
  const selectableRoles = roles.filter(
  (role) =>
    role.code === 'customer' ||
    role.code === 'store'
);
  const [rolesLoading, setRolesLoading] = useState(true);
  const [rolesError, setRolesError] = useState('');
  const [rolesRetryCount, setRolesRetryCount] = useState(0);
  const [submitError, setSubmitError] = useState('');
  const history = useHistory();
  const {
  register,
  handleSubmit,
  watch,
  setValue,
  formState: { errors, isSubmitting },
} = useForm({
  defaultValues: {
  role_id: '',
},
  shouldUnregister: true,
});
const selectedRoleId = watch('role_id');

const selectedRoleOption = selectableRoles.find(
  (role) => Number(role.id) === Number(selectedRoleId)
);

const isStoreRole = selectedRoleOption?.code === 'store';

useEffect(() => {
  let isMounted = true;

  const loadRoles = async () => {
    try {
      setRolesLoading(true);
      setRolesError('');

      const loadedRoles = await dispatch(fetchRolesIfNeeded());

      const customerRole = loadedRoles.find(
        (role) => role.code === 'customer'
      );

      if (!customerRole) {
        throw new Error('Customer role not found.');
      }

      if (isMounted) {
        setValue('role_id', Number(customerRole.id));
      }
    } catch (error) {
      if (isMounted) {
        setRolesError(
          'Roles could not be loaded. Please refresh the page.'
        );
      }
    } finally {
      if (isMounted) {
        setRolesLoading(false);
      }
    }
  };

  loadRoles();

  return () => {
    isMounted = false;
  };
}, [dispatch, setValue, rolesRetryCount]);

const onSubmit = async (formData) => {
  setSubmitError('');

  const selectedRole = selectableRoles.find(
  (role) => Number(role.id) === Number(formData.role_id)
);

  if (!selectedRole) {
    setSubmitError('Please select a valid account type.');
    return;
  }

  const payload = {
    name: formData.name.trim(),
    email: formData.email.trim(),
    password: formData.password,
    role_id: Number(formData.role_id),
  };

  if (selectedRole.code === 'store') {
    if (!formData.store) {
      setSubmitError('Please complete all store information.');
      return;
    }

    payload.store = {
      name: formData.store.name,
      phone: formData.store.phone,
      tax_no: formData.store.tax_no,
      bank_account: formData.store.bank_account,
    };
  }

  try {
    await api.post('/signup', payload);

    toast.warning(
      'You need to click link in email to activate your account!'
    );

    if (history.length > 1) {
      history.goBack();
    } else {
      history.push('/');
    }
  } catch (error) {
  const apiError = error.response?.data;

  if (apiError?.err?.code === '23505') {
    const isDuplicateEmail =
      apiError.err.constraint === 'users_email_key';

    setSubmitError(
      isDuplicateEmail
        ? 'This email address is already registered. Please use another email.'
        : 'An account with these details already exists. Please check your information.'
    );

    return;
  }

  const responseMessage =
    apiError?.message ?? apiError?.error;

  setSubmitError(
    typeof responseMessage === 'string' &&
      responseMessage.trim().length > 0 &&
      responseMessage.length <= 250
      ? responseMessage
      : 'Unable to create your account. Please check your details and try again.'
  );
}
};

  return (
    <section className="flex w-full justify-center bg-[#FAFAFA] px-4 py-12">
      <div className="w-full max-w-[500px] rounded-[8px] bg-white p-6 shadow-sm sm:p-10">
        <h1 className="mb-2 text-center text-[28px] font-bold text-[#252B42]">
          Create an Account
        </h1>

        <p className="mb-8 text-center text-[14px] text-[#737373]">
          Sign up to create your account.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="name"
              className="text-[14px] font-bold text-[#252B42]"
            >
              Name
            </label>

            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              {...register('name', {
                required: 'Name is required.',
                minLength: {
                  value: 3,
                  message: 'Name must be at least 3 characters.',
                },
              })}
              className="h-[48px] rounded-[5px] border border-[#D6D6D6] px-4 text-[14px] outline-none focus:border-[#23A6F0]"
            />

            {errors.name && (
              <p className="text-[12px] text-[#E74040]">
                {errors.name.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <label
                htmlFor="email"
                className="text-[14px] font-bold text-[#252B42]"
            >
                Email
            </label>

            <input
                id="email"
                type="email"
                placeholder="Enter your email"
                {...register('email', {
                required: 'Email is required.',
                pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Please enter a valid email address.',
            },
    })}
                className="h-[48px] rounded-[5px] border border-[#D6D6D6] px-4 text-[14px] outline-none focus:border-[#23A6F0]"
            />

            {errors.email && (
        <p className="text-[12px] text-[#E74040]">
      {errors.email.message}
    </p>
  )}
</div>
<div className="flex flex-col gap-2">
  <label
    htmlFor="password"
    className="text-[14px] font-bold text-[#252B42]"
  >
    Password
  </label>

  <input
    id="password"
    type="password"
    placeholder="Enter your password"
    autoComplete="new-password"
    {...register('password', {
      required: 'Password is required.',
      minLength: {
        value: 8,
        message: 'Password must be at least 8 characters.',
      },
      pattern: {
        value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
        message:
          'Password must contain uppercase, lowercase, number and special character.',
      },
    })}
    className="h-[48px] rounded-[5px] border border-[#D6D6D6] px-4 text-[14px] outline-none focus:border-[#23A6F0]"
  />

  {errors.password && (
    <p className="text-[12px] text-[#E74040]">
      {errors.password.message}
    </p>
  )}
</div>
<div className="flex flex-col gap-2">
  <label
    htmlFor="passwordConfirm"
    className="text-[14px] font-bold text-[#252B42]"
  >
    Confirm Password
  </label>

  <input
    id="passwordConfirm"
    type="password"
    placeholder="Confirm your password"
    autoComplete="new-password"
    {...register('passwordConfirm', {
      required: 'Please confirm your password.',
      validate: (value) =>
        value === watch('password') || 'Passwords do not match.',
    })}
    className="h-[48px] rounded-[5px] border border-[#D6D6D6] px-4 text-[14px] outline-none focus:border-[#23A6F0]"
  />

  {errors.passwordConfirm && (
    <p className="text-[12px] text-[#E74040]">
      {errors.passwordConfirm.message}
    </p>
  )}
</div>
<div className="flex flex-col gap-2">
  <label
    htmlFor="role_id"
    className="text-[14px] font-bold text-[#252B42]"
  >
    Account Type
  </label>

  {rolesLoading ? (
  <p className="text-[14px] text-[#737373]">
    Loading account types...
  </p>
) : rolesError ? (
  <div className="flex flex-col gap-2">
    <p className="text-[12px] text-[#E74040]" role="alert">
      {rolesError}
    </p>

    <button
      type="button"
      onClick={() =>
        setRolesRetryCount((current) => current + 1)
      }
      className="w-fit text-[14px] font-bold text-[#23A6F0] underline"
    >
      Try again
    </button>
  </div>
) : (
  <select
      id="role_id"
      {...register('role_id', {
        required: 'Please select an account type.',
        valueAsNumber: true,
      })}
      className="h-[48px] rounded-[5px] border border-[#D6D6D6] bg-white px-4 text-[14px] outline-none focus:border-[#23A6F0]"
    >
      {selectableRoles.map((role) => (
        <option key={role.id} value={role.id}>
          {role.name}
        </option>
      ))}
    </select>
  )}

  {errors.role_id && (
    <p className="text-[12px] text-[#E74040]" role="alert">
      {errors.role_id.message}
    </p>
  )}
</div>
{isStoreRole && (
  <div className="flex flex-col gap-2">
    <label
      htmlFor="store-name"
      className="text-[14px] font-bold text-[#252B42]"
    >
      Store Name
    </label>

    <input
      id="store-name"
      type="text"
      placeholder="Enter your store name"
      {...register('store.name', {
        required: 'Store name is required.',
        validate: (value) =>
          value.trim().length >= 3 ||
          'Store name must be at least 3 characters.',
        setValueAs: (value) => value.trim(),
      })}
      className="h-[48px] rounded-[5px] border border-[#D6D6D6] px-4 text-[14px] outline-none focus:border-[#23A6F0]"
    />

    {errors.store?.name && (
      <p className="text-[12px] text-[#E74040]" role="alert">
        {errors.store.name.message}
      </p>
    )}
  </div>
)}
{isStoreRole && (
  <div className="flex flex-col gap-2">
    <label
      htmlFor="store-phone"
      className="text-[14px] font-bold text-[#252B42]"
    >
      Store Phone
    </label>

    <input
      id="store-phone"
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      placeholder="05XX XXX XX XX"
      {...register('store.phone', {
        required: 'Store phone is required.',
        setValueAs: (value) => {
          let digits = value.replace(/\D/g, '');

          if (digits.startsWith('0090') && digits.length === 14) {
            digits = digits.slice(4);
          } else if (digits.startsWith('90') && digits.length === 12) {
            digits = digits.slice(2);
          }

          if (digits.length === 10) {
            digits = `0${digits}`;
          }

          return digits;
        },
        validate: (value) =>
          /^0(?:[2-5]\d{9}|800\d{7}|850\d{7})$/.test(value) ||
          'Please enter a valid phone number.',
      })}
      className="h-[48px] rounded-[5px] border border-[#D6D6D6] px-4 text-[14px] outline-none focus:border-[#23A6F0]"
    />

    {errors.store?.phone && (
      <p className="text-[12px] text-[#E74040]" role="alert">
        {errors.store.phone.message}
      </p>
    )}
  </div>
)}
{isStoreRole && (
  <div className="flex flex-col gap-2">
    <label
      htmlFor="store-tax-no"
      className="text-[14px] font-bold text-[#252B42]"
    >
      Store Tax ID
    </label>

    <input
      id="store-tax-no"
      type="text"
      maxLength={12}
      autoCapitalize="characters"
      placeholder="T1234V123456"
      {...register('store.tax_no', {
        required: 'Store Tax ID is required.',
        setValueAs: (value) => value.trim().toUpperCase(),
        pattern: {
          value: /^T\d{4}V\d{6}$/,
          message: 'Tax ID must match the format TXXXXVXXXXXX.',
        },
      })}
      className="h-[48px] rounded-[5px] border border-[#D6D6D6] px-4 text-[14px] outline-none focus:border-[#23A6F0]"
    />

    {errors.store?.tax_no && (
      <p className="text-[12px] text-[#E74040]" role="alert">
        {errors.store.tax_no.message}
      </p>
    )}
  </div>
)}
{isStoreRole && (
  <div className="flex flex-col gap-2">
    <label
      htmlFor="store-bank-account"
      className="text-[14px] font-bold text-[#252B42]"
    >
      Store Bank Account (IBAN)
    </label>

    <input
      id="store-bank-account"
      type="text"
      inputMode="text"
      maxLength={32}
      autoCapitalize="characters"
      autoComplete="off"
      spellCheck={false}
      placeholder="TR ile başlayan IBAN"
      {...register('store.bank_account', {
        required: 'Store IBAN is required.',
        setValueAs: (value) =>
          value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase(),
        validate: (value) =>
          isValidTurkishIban(value) ||
          'Please enter a valid IBAN.',
      })}
      className="h-[48px] rounded-[5px] border border-[#D6D6D6] px-4 text-[14px] outline-none focus:border-[#23A6F0]"
    />

    {errors.store?.bank_account && (
      <p
        className="text-[12px] text-[#E74040]"
        role="alert"
      >
        {errors.store.bank_account.message}
      </p>
    )}
  </div>
)}
{submitError && (
  <p
    className="text-[12px] text-[#E74040]"
    role="alert"
  >
    {submitError}
  </p>
)}
          <button
  type="submit"
  disabled={isSubmitting}
  aria-busy={isSubmitting}
  className="flex h-[48px] items-center justify-center gap-2 rounded-[5px] bg-[#23A6F0] text-[14px] font-bold text-white disabled:cursor-not-allowed disabled:opacity-70"
>
  {isSubmitting && (
    <span
      className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
      aria-hidden="true"
    />
  )}

  {isSubmitting ? 'Creating account...' : 'Sign Up'}
</button>
        </form>
      </div>
    </section>
  );
}

export default SignupPage;