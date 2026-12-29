import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms"


export function englishOnly(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    if (value === null || value === undefined || value === '') {
      return null;
    }

    const isValid = /^[a-z A-Z0-9\s.,!?'"()\-_@#&/:;]+$/.test(value);

    return isValid ? null : { englishOnly: true };
  };
}