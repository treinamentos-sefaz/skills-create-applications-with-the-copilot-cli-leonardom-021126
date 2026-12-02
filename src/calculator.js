#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Uso: node calculator.js <operação> <a> <b>
 *
 * Operações suportadas:
 *   addition       (ou +)  - adição:        a + b
 *   subtraction    (ou -)  - subtração:     a - b
 *   multiplication (ou x)  - multiplicação: a * b
 *   division       (ou /)  - divisão:       a / b (erro se b for 0)
 */

// Adição
function addition(a, b) {
  return a + b;
}

// Subtração
function subtraction(a, b) {
  return a - b;
}

// Multiplicação
function multiplication(a, b) {
  return a * b;
}

// Divisão (divisão por zero gera erro)
function division(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

// Módulo (resto da divisão; divisão por zero gera erro)
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a % b;
}

// Potência
function power(base, exponent) {
  return base ** exponent;
}

// Raiz quadrada (números negativos geram erro)
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Não é possível calcular a raiz quadrada de um número negativo.');
  }
  return Math.sqrt(n);
}

const operations = {
  addition,
  '+': addition,
  subtraction,
  '-': subtraction,
  multiplication,
  x: multiplication,
  division,
  '/': division,
};

function main(args) {
  const [op, rawA, rawB] = args;

  if (args.length !== 3) {
    console.error('Uso: node calculator.js <addition|subtraction|multiplication|division> <a> <b>');
    return 1;
  }

  const fn = operations[op];
  if (!fn) {
    console.error(`Operação inválida: "${op}". Use addition, subtraction, multiplication ou division.`);
    return 1;
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (rawA.trim() === '' || rawB.trim() === '' || Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Os operandos devem ser números válidos.');
    return 1;
  }

  try {
    console.log(fn(a, b));
    return 0;
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { addition, subtraction, multiplication, division, modulo, power, squareRoot };
