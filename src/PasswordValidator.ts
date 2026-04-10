export interface ValidationResult {
    isValid: boolean;
    errors: string[];
}

export class PasswordValidator {
    validate(password: string): ValidationResult {
        const errors: string[] = [];
        if (password.length === 0) {
            errors.push('Le mot de passe ne peut pas être vide.');
        }
        if (!this.hasMinLenght(password)) {
            errors.push('Le mot de passe doit comporter au moins 8 caractères.');
        }
        if (!this.hasUpperCase(password)) {
            errors.push('Le mot de passe doit comporter au moins une lettre majuscule.');
        }
        if (!this.hasLowerCase(password)) {
            errors.push('Le mot de passe doit comporter au moins une lettre minuscule.');
        }
        if (!this.hasNumber(password)) {
            errors.push('Le mot de passe doit comporter au moins un chiffre.');
        }
        if (!this.hasSpecialCaracter(password)) {
            errors.push('Le mot de passe doit comporter au moins un caractère spécial.');
        }
        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }
    private hasMinLenght(str: string): boolean {
        return str.length >= 8;
    }

    private hasUpperCase (str: string): boolean {
        return /[A-Z]/.test(str);
    }
    private hasLowerCase (str: string): boolean {
        return /[a-z]/.test(str);
    }

    private hasNumber (str: string): boolean {
        return /[0-9]/.test(str);
    }

    private hasSpecialCaracter (str: string): boolean {
        return /[!@#$%^&*]/.test(str);
    }

}