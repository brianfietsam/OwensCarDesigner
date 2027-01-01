import ts from 'typescript-eslint';
export default ts.config(...ts.configs.strict, { rules: { '@typescript-eslint/no-non-null-assertion': 'off', '@typescript-eslint/no-unused-expressions': 'off', '@typescript-eslint/no-dynamic-delete': 'off' } });
