import { describe, it, expect } from 'vitest';
import { PasswordValidator } from '../src/PasswordValidator';

describe('PasswordValidator', () => {
    it.each([
            ['Abcdefg1*'],
            ['MonMotDePasse9$'],
            ['P4ssw0rdOk#']
        ] as [string][])('isValid("%s") retourne true', (password) => {
        const validator = new PasswordValidator();
        const result = validator.validate(password);
        expect(result.isValid).toBe(true);
    });

    it.each([
        ['Abcde7'],
    ] as [string][])('isValid - trop court("%s") retourne false', (password) => {
        const validator = new PasswordValidator();
        const result = validator.validate(password);
        expect(result.isValid).toBe(false);
        expect(result.errors).toContain('Le mot de passe doit comporter au moins 8 caractères.')
    });

    it.each([
        ['abcdefgf7']
    ] as [string][])('isValid - pas de majuscule("%s") retourne false', (password) => {
        const validator = new PasswordValidator();
        const result = validator.validate(password);
        expect(result.isValid).toBe(false);
        expect(result.errors).toContain('Le mot de passe doit comporter au moins une lettre majuscule.')
    });

    it.each([
        ['ABCDEFGH8']
    ] as [string][])('isValid - pas de minuscule ("%s") retourne false', (password) => {
        const validator = new PasswordValidator();
        const result = validator.validate(password);
        expect(result.isValid).toBe(false);
        expect(result.errors).toContain('Le mot de passe doit comporter au moins une lettre minuscule.');
    });

    it.each([
        ['ABCdefgH']
    ] as [string][])('isValid - pas de chiffre ("%s") retourne false', (password) => {
        const validator = new PasswordValidator();
        const result = validator.validate(password);
        expect(result.isValid).toBe(false);
        expect(result.errors).toContain('Le mot de passe doit comporter au moins un chiffre.');
    });

    it.each([
        ['']
    ] as [string][])('isValid - chaîne vide ("%s") retourne false', (password) => {
        const validator = new PasswordValidator();
        const result = validator.validate(password);
        expect(result.isValid).toBe(false);
        expect(result.errors).toContain('Le mot de passe ne peut pas être vide.');
    });

    it.each([
        ['Abcdefg1!']
    ] as [string][])('isValid - exactement 8 caractères ("%s") retourne true', (password) => {
        const validator = new PasswordValidator();
        const result = validator.validate(password);
        expect(result.isValid).toBe(true);
    });

    it.each([
        ['12345678']
    ] as [string][])('isValid - que des chiffres ("%s") retourne false', (password) => {
        const validator = new PasswordValidator();
        const result = validator.validate(password);
        expect(result.isValid).toBe(false);
        expect(result.errors).toEqual(
            ['Le mot de passe doit comporter au moins une lettre majuscule.',
            'Le mot de passe doit comporter au moins une lettre minuscule.',
            'Le mot de passe doit comporter au moins un caractère spécial.']
        );
    });

    it.each([
        ['ABCDEFG1']
    ] as [string][])('isValid - que des majuscules + chiffres ("%s") retourne false', (password) => {
        const validator = new PasswordValidator();
        const result = validator.validate(password);
        expect(result.isValid).toBe(false);
        expect(result.errors).toContain('Le mot de passe doit comporter au moins une lettre minuscule.');
    });

    it.each([
        ['Aaaaaaaaaaaaaaa1!']
    ] as [string][])('isValid - mot de passe très long + chiffres ("%s") retourne true', (password) => {
        const validator = new PasswordValidator();
        const result = validator.validate(password);
        expect(result.isValid).toBe(true);
    });

    it('validate - trop court et pas de chiffre retourne les deux erreurs', () => {
        const validator = new PasswordValidator();
        const result = validator.validate('Abcde!');
        expect(result.isValid).toBe(false);
        expect(result.errors).toHaveLength(2);
        expect(result.errors.some(e => e.includes('8 caractères'))).toBe(true)
        expect(result.errors.some(e => e.includes('chiffre'))).toBe(true);
    });

    it.each([
        ['Aaaaaaaaaaaaaaa1']
    ] as [string][])('isValid - mot de passe contient un caractère spécial ("%s") retourne true', (password) => {
        const validator = new PasswordValidator();
        const result = validator.validate(password);
        expect(result.isValid).toBe(false);
        expect(result.errors).toContain('Le mot de passe doit comporter au moins un caractère spécial.');

    });
});