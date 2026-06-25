# 🌿 Health E-Commerce - Complete DevOps Pipeline

![CI/CD](https://github.com/muzakki/health-ecommerce-devops/actions/workflows/ci.yml/badge.svg)
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-20-green)

Pipeline CI/CD lengkap untuk aplikasi Health E-Commerce menggunakan GitHub Actions.

## 🚀 Tech Stack

- **CI/CD**: GitHub Actions
- **Testing**: Jest
- **Linting**: ESLint + Prettier
- **Git Hooks**: Husky + Commitlint
- **Security**: npm audit

## 📁 Struktur Project

.

├── .github/

│   ├── workflows/

│   │   ├── ci.yml          # CI Pipeline

│   │   └── deploy.yml      # CD Pipeline

│   ├── pull_request_template.md

│   └── CODEOWNERS

├── tests/

│   └── unit/

│       └── devops.test.js

├── .eslintrc.js

├── .prettierrc

├── jest.config.js

└── package.json

## ⚙️ Setup

```bash
npm install
```

## 🧪 Testing

```bash
npm run test:unit      # Unit tests
npm run test:coverage  # Coverage report
```

## 🔍 Linting

```bash
npm run lint           # Check
npm run lint:fix       # Auto fix
npm run format:check   # Prettier check
npm run format         # Auto format
```

## 🔄 CI/CD Pipeline

### On Push/PR:
1. ✅ Lint & Format check
2. ✅ Unit tests
3. ✅ Coverage report
4. ✅ Security scan

### On Merge to main:
1. ✅ All checks pass
2. ✅ Auto deploy

## 📋 Git Flow
main ← develop ← feature/*

← hotfix/*

← release/*

## 🛡️ Branch Protection Rules

- Require PR review sebelum merge
- Require status checks pass
- Require branches up to date
- Conventional commits required