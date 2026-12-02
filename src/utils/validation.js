export function validateContactForm(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter at least 2 characters.';
  }

  if (!values.institutionName.trim()) {
    errors.institutionName = 'Institution or organisation name is required.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!/^[0-9+\-\s()]{7,15}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const isValidMobile = (value) => /^[0-9]{10}$/.test(value.replace(/[^0-9]/g, ''));

export function validateRegistrationForm(values) {
  const errors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!values.email.trim() && !values.mobile.trim()) {
    errors.email = 'Provide at least an email address or mobile number.';
  }

  if (values.email.trim() && !isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.mobile.trim()) {
    errors.mobile = 'Mobile number is required.';
  } else if (!isValidMobile(values.mobile)) {
    errors.mobile = 'Please enter a valid 10-digit mobile number.';
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
}

export function validateLoginForm(values) {
  const errors = {};
  const id = values.identifier.trim();

  if (!id) {
    errors.identifier = 'Please enter your mobile number or email address.';
  } else if (!isValidEmail(id) && !isValidMobile(id)) {
    errors.identifier = 'Enter a valid email address or 10-digit mobile number.';
  }

  if (!values.password) {
    errors.password = 'Please enter your password.';
  }

  return errors;
}

export function validateAddressForm(values) {
  const errors = {};

  if (!values.recipientName.trim()) {
    errors.recipientName = 'Recipient name is required.';
  }

  if (!values.phone.trim() || !isValidMobile(values.phone)) {
    errors.phone = 'Enter a valid 10-digit phone number.';
  }

  if (!values.address.trim() || values.address.trim().length < 8) {
    errors.address = 'Please enter the complete delivery address.';
  }

  if (!/^[0-9]{6}$/.test(values.pincode.trim())) {
    errors.pincode = 'Enter a valid 6-digit pincode.';
  }

  return errors;
}
