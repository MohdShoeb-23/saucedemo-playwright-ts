export const USERS = {
  standard: {
    username: process.env.SAUCE_USERNAME ?? 'standard_user',
    password: process.env.SAUCE_PASSWORD ?? 'secret_sauce',
  },
  lockedOut: {
    username: 'locked_out_user',
    password: process.env.SAUCE_PASSWORD ?? 'secret_sauce',
  },
  invalid: {
    username: 'invalid_qa_user',
    password: 'wrong_password_123',
  },
} as const;

export const PRODUCTS = {
  backpack: {
    name: 'Sauce Labs Backpack',
    price: 29.99,
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    price: 9.99,
  },
  boltTShirt: {
    name: 'Sauce Labs Bolt T-Shirt',
    price: 15.99,
  },
  fleeceJacket: {
    name: 'Sauce Labs Fleece Jacket',
    price: 49.99,
  },
} as const;

export const CHECKOUT_INFO = {
  firstName: 'Shoeb',
  lastName: 'QA',
  postalCode: '560001',
} as const;

export const ERROR_MESSAGES = {
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
  authRequiredInventory: "Epic sadface: You can only access '/inventory.html' when you are logged in.",
  firstNameRequired: 'Error: First Name is required',
  lastNameRequired: 'Error: Last Name is required',
  postalCodeRequired: 'Error: Postal Code is required',
} as const;

export const SOCIAL_LINKS = [
  {
    name: 'X (Twitter)',
    key: 'x' as const,
    expectedHostPattern: /(x\.com|twitter\.com)/i,
  },
  {
    name: 'Facebook',
    key: 'facebook' as const,
    expectedHostPattern: /facebook\.com/i,
  },
  {
    name: 'LinkedIn',
    key: 'linkedin' as const,
    expectedHostPattern: /linkedin\.com/i,
  },
] as const;

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

