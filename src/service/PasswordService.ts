import type { PasswordValidation } from "../types/password"

const hasMixedCase = (password : string): PasswordValidation => {
    
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);

    const hasMixedCase = hasLowercase && hasUppercase;

    if(!hasMixedCase){
        return {
            isValid: false,
            error: "The password must contain both uppercase and lowercase letters"
        }
    }

    return {
        isValid: true
    }
}

const hasNumbers = (password: string): PasswordValidation  => {

    const hasNumbers = /[0-9]/.test(password)

    if(!hasNumbers){
        return {
            isValid: false,
            error: "The password must contain numbers"
        }
    }

    return {
        isValid: true
    }
}

const hasSpecialChars = (password: string): PasswordValidation => {

    const hasSpecialChars = /[@#+_.,-]/.test(password);

    if(!hasSpecialChars){
        return {
            isValid: false,
            error: "The password must contain special characters"
        }
    }

    return {
        isValid: true
    }
}

const hasMinLength = (password: string): PasswordValidation => {

    const MIN_LENGTH = 8;

    if(password.length < MIN_LENGTH ){
        return {
            isValid: false,
            error: `The password must be at least ${MIN_LENGTH} characters long`
        }
    }
    
    return {
        isValid: true
    }
}

const doesNotContainUsername = (password: string, username: string): PasswordValidation => {

    const usernameLower = username.toLowerCase();
    const passwordLower = password.toLowerCase();

    if(passwordLower.includes(usernameLower)){
        return {
            isValid: false,
            error: "The password must not contain username"
        }
    }

    return {
        isValid: true
    }
}

const hasCommonPassword = (password: string, commonpassword: string []): PasswordValidation => {
    
    const passwordLower = password.toLowerCase();

    const passwordMatch = commonpassword.some(
        (word) => passwordLower.includes(word.toLowerCase())
    );

    if(passwordMatch){
        return {
            isValid: false,
            error: "The password must not contain common words"
        }
    }

    return {
        isValid: true
    }
}

export const validatePassword = (password: string, username: string, commonpassword: string[]): PasswordValidation => {

    const validations: PasswordValidation[] = [
        hasMixedCase(password),
        hasNumbers(password),
        hasSpecialChars(password),
        hasMinLength(password),
        doesNotContainUsername(password, username),
        hasCommonPassword(password, commonpassword)
    ];

    const error: PasswordValidation | undefined = validations.find((v) => !v.isValid);

    const result = error ?? { isValid: true };

    return result;
}