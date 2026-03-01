import { validateCandidateData } from '../validator';

describe('validateCandidateData', () => {
    const validCandidate = {
        firstName: 'Juan',
        lastName: 'García',
        email: 'juan.garcia@example.com',
        phone: '612345678',
        address: 'Calle Mayor 1',
    };

    describe('when creating a new candidate (no id)', () => {
        it('should not throw for valid candidate data', () => {
            expect(() => validateCandidateData(validCandidate)).not.toThrow();
        });

        it('should throw if firstName is missing', () => {
            const data = { ...validCandidate, firstName: '' };
            expect(() => validateCandidateData(data)).toThrow('Invalid name');
        });

        it('should throw if firstName is too short (< 2 chars)', () => {
            const data = { ...validCandidate, firstName: 'A' };
            expect(() => validateCandidateData(data)).toThrow('Invalid name');
        });

        it('should throw if firstName contains numbers', () => {
            const data = { ...validCandidate, firstName: 'Juan123' };
            expect(() => validateCandidateData(data)).toThrow('Invalid name');
        });

        it('should throw for an invalid email format', () => {
            const data = { ...validCandidate, email: 'not-an-email' };
            expect(() => validateCandidateData(data)).toThrow('Invalid email');
        });

        it('should throw for an invalid Spanish phone number', () => {
            const data = { ...validCandidate, phone: '123456789' };
            expect(() => validateCandidateData(data)).toThrow('Invalid phone');
        });

        it('should not throw when phone is undefined (optional field)', () => {
            const data = { ...validCandidate, phone: undefined };
            expect(() => validateCandidateData(data)).not.toThrow();
        });

        it('should throw if address exceeds 100 characters', () => {
            const data = { ...validCandidate, address: 'A'.repeat(101) };
            expect(() => validateCandidateData(data)).toThrow('Invalid address');
        });

        it('should validate educations entries', () => {
            const data = {
                ...validCandidate,
                educations: [{ institution: '', title: 'Grado en Informática', startDate: '2020-09-01' }],
            };
            expect(() => validateCandidateData(data)).toThrow('Invalid institution');
        });

        it('should validate workExperiences entries', () => {
            const data = {
                ...validCandidate,
                workExperiences: [{ company: 'ACME', position: '', startDate: '2022-01-01' }],
            };
            expect(() => validateCandidateData(data)).toThrow('Invalid position');
        });

        it('should validate CV data when provided', () => {
            const data = {
                ...validCandidate,
                cv: { filePath: '', fileType: 'pdf' },
            };
            expect(() => validateCandidateData(data)).toThrow('Invalid CV data');
        });
    });

    describe('when editing an existing candidate (id present)', () => {
        it('should skip all validations and not throw', () => {
            const data = { id: 42, firstName: '', email: 'bad-email' };
            expect(() => validateCandidateData(data)).not.toThrow();
        });
    });
});
