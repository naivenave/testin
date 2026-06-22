import { expect } from 'vitest';
import * as matchers from '@testing-library/jest-dom/matchers';

// Vitest ke expect framework ko extend karo jest-dom ke matchers ke saath
expect.extend(matchers);