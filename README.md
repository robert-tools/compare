# 🗂️ @robert.tools/compare

A library with different basic compare tools

## 📜 Usage

### 🟢 Installation

```bash
npm install @robert.tools/compare
```

### 📝 Sample usage

```typescript
import { compare } from '@robert.tools/compare';

compare('hello', 'hello'); // true
compare({ a: 1 }, { a: 1 }); // true
```

## 🗃️ commands

* **compare():** deep compare two values
* **compareArrays():** deep compare two arrays
* **compareObjects():** deep compare two objects
* **compareJSON():** compares two JSON objects and identifies missing, mismatched,
  and extra keys

## ⚖️ Notes

This software is hand-crafted, test-driven and assisted by AI tools. I know each
line of my code. ✌️

| Tool | Comment |
| --- | --- |
| ![assisted by Jest](https://img.shields.io/badge/Jest-TDD-008800?logo=jest) | Test-driven development with Jest |
| ![assisted by robert.tools](https://img.shields.io/badge/robert.tools-ecosystem-008800) | Part of the robert.tools ecosystem |
| ![assisted by GitHub Copilot](https://img.shields.io/badge/GitHub_Copilot-assisted-8A2BE2?logo=githubcopilot) | Code completion |
| ![assisted by OpenAI](https://img.shields.io/badge/OpenAI-assisted-8A2BE2?logo=openai) | chatGPT research |
