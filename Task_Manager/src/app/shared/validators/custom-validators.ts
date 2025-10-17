export class CustomValidators {
  // ✅ Only letters and spaces (for First & Last Name)
  static isValidName(name: string): boolean {
    const pattern = /^[A-Za-z\s]+$/;
    return pattern.test(name.trim());
  }

  // ✅ Universal Email Validator (use everywhere)
  static isValidEmail(email: string): boolean {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email.trim());
  }

  // ✅ Password Validator:
  // - Min length: 4
  // - At least 1 uppercase, 1 lowercase, 1 digit, 1 special character
  static isStrongPassword(password: string): boolean {
    const pattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{4,}$/;
    return pattern.test(password);
  }

  // ✅ Phone number: exactly 10 digits (no spaces or symbols)
  static isValidPhone(phone: string): boolean {
    const pattern = /^[0-9]{10}$/;
    return pattern.test(phone.trim());
  }

  static isFutureOrToday(dateStr: string): boolean {
    if (!dateStr) return true; // ignore empty date
    const inputDate = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return inputDate >= today; // true if today or future
  }


}
