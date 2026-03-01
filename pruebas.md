# Resultado de la ejecución de pruebas

## Comando ejecutado

```bash
cd backend
npm test
```

## Salida de consola

```
> backend@1.0.0 test
> jest

 PASS  src/application/__tests__/validator.test.ts
  validateCandidateData
    when creating a new candidate (no id)
      ✓ should not throw for valid candidate data (1 ms)
      ✓ should throw if firstName is missing (11 ms)
      ✓ should throw if firstName is too short (< 2 chars) (1 ms)
      ✓ should throw if firstName contains numbers (1 ms)
      ✓ should throw for an invalid email format
      ✓ should throw for an invalid Spanish phone number (1 ms)
      ✓ should not throw when phone is undefined (optional field)
      ✓ should throw if address exceeds 100 characters (1 ms)
      ✓ should validate educations entries (1 ms)
      ✓ should validate workExperiences entries (1 ms)
      ✓ should validate CV data when provided (1 ms)
    when editing an existing candidate (id present)
      ✓ should skip all validations and not throw

Test Suites: 1 passed, 1 total
Tests:       12 passed, 12 total
Snapshots:   0 total
Time:        1.205 s
Ran all test suites.
```

## Resumen

| Métrica          | Valor       |
|------------------|-------------|
| Test Suites      | 1 pasada    |
| Tests totales    | 12          |
| Tests pasados    | ✅ 12        |
| Tests fallados   | ❌ 0         |
| Tiempo total     | 1.205 s     |

## Archivo de tests

`backend/src/application/__tests__/validator.test.ts`

Cubre la función `validateCandidateData` del módulo `backend/src/application/validator.ts`.
