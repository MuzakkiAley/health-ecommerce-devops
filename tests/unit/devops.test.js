/**
 * Unit Tests - Modul 10 DevOps
 * Challenge #1-4: Testing untuk CI/CD pipeline
 */

// ===============================
// Utility functions yang ditest
// ===============================
const validateBranchName = (branch) => {
  const validPatterns = /^(main|develop|feature\/|hotfix\/|release\/)/;
  return validPatterns.test(branch);
};

const parseCommitMessage = (message) => {
  const conventionalPattern = /^(feat|fix|docs|style|refactor|test|chore|perf)(\(.+\))?: .+/;
  return {
    isValid: conventionalPattern.test(message),
    type: message.split(':')[0].split('(')[0]
  };
};

const calculateCoverage = (tested, total) => {
  if (total === 0) return 0;
  return Math.round((tested / total) * 100);
};

const validateEnvVars = (required, provided) => {
  const missing = required.filter(key => !provided.includes(key));
  return { isValid: missing.length === 0, missing };
};

const generateVersion = (major, minor, patch) => {
  if (major < 0 || minor < 0 || patch < 0) {
    throw new Error('Version numbers cannot be negative');
  }
  return `${major}.${minor}.${patch}`;
};

// ==========================================
describe('DevOps Utils - Unit Tests', () => {

  // ===============================
  // Branch Name Validation
  // ===============================
  describe('validateBranchName', () => {
    test('menerima branch name yang valid', () => {
      expect(validateBranchName('main')).toBe(true);
      expect(validateBranchName('develop')).toBe(true);
      expect(validateBranchName('feature/add-auth')).toBe(true);
      expect(validateBranchName('hotfix/fix-login')).toBe(true);
      expect(validateBranchName('release/v1.0.0')).toBe(true);
    });

    test('menolak branch name yang tidak valid', () => {
      expect(validateBranchName('my-random-branch')).toBe(false);
      expect(validateBranchName('test')).toBe(false);
      expect(validateBranchName('')).toBe(false);
    });
  });

  // ===============================
  // Commit Message Validation
  // ===============================
  describe('parseCommitMessage', () => {
    test('memvalidasi conventional commit yang benar', () => {
      expect(parseCommitMessage('feat: add login page').isValid).toBe(true);
      expect(parseCommitMessage('fix: resolve auth bug').isValid).toBe(true);
      expect(parseCommitMessage('docs: update README').isValid).toBe(true);
      expect(parseCommitMessage('test: add unit tests').isValid).toBe(true);
    });

    test('menolak commit message yang tidak conventional', () => {
      expect(parseCommitMessage('added login page').isValid).toBe(false);
      expect(parseCommitMessage('fix login bug').isValid).toBe(false);
      expect(parseCommitMessage('').isValid).toBe(false);
    });

    test('mengekstrak tipe commit dengan benar', () => {
      expect(parseCommitMessage('feat: add feature').type).toBe('feat');
      expect(parseCommitMessage('fix: bug fix').type).toBe('fix');
    });
  });

  // ===============================
  // Coverage Calculation
  // ===============================
  describe('calculateCoverage', () => {
    test('menghitung coverage dengan benar', () => {
      expect(calculateCoverage(80, 100)).toBe(80);
      expect(calculateCoverage(50, 100)).toBe(50);
      expect(calculateCoverage(100, 100)).toBe(100);
    });

    test('mengembalikan 0 jika total 0', () => {
      expect(calculateCoverage(0, 0)).toBe(0);
    });

    test('membulatkan hasil dengan benar', () => {
      expect(calculateCoverage(1, 3)).toBe(33);
    });
  });

  // ===============================
  // Environment Variable Validation
  // ===============================
  describe('validateEnvVars', () => {
    test('valid jika semua env vars tersedia', () => {
      const required = ['NODE_ENV', 'PORT', 'MONGODB_URI'];
      const provided = ['NODE_ENV', 'PORT', 'MONGODB_URI', 'JWT_SECRET'];
      const result = validateEnvVars(required, provided);
      expect(result.isValid).toBe(true);
      expect(result.missing).toHaveLength(0);
    });

    test('mendeteksi env vars yang hilang', () => {
      const required = ['NODE_ENV', 'PORT', 'MONGODB_URI', 'JWT_SECRET'];
      const provided = ['NODE_ENV', 'PORT'];
      const result = validateEnvVars(required, provided);
      expect(result.isValid).toBe(false);
      expect(result.missing).toContain('MONGODB_URI');
      expect(result.missing).toContain('JWT_SECRET');
    });
  });

  // ===============================
  // Version Generation
  // ===============================
  describe('generateVersion', () => {
    test('menghasilkan versi yang benar', () => {
      expect(generateVersion(1, 0, 0)).toBe('1.0.0');
      expect(generateVersion(2, 3, 1)).toBe('2.3.1');
      expect(generateVersion(0, 0, 1)).toBe('0.0.1');
    });

    test('melempar error untuk angka negatif', () => {
      expect(() => generateVersion(-1, 0, 0)).toThrow('Version numbers cannot be negative');
      expect(() => generateVersion(1, -1, 0)).toThrow();
    });
  });
});