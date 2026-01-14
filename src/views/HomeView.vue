<template>
  <div class="calculator-container futuristic-bg">
    <div class="calculator futuristic-calculator">

      <div class="display futuristic-display">
        <span>{{ display }}</span>
      </div>

      <div class="buttons futuristic-buttons">

        <button @click="numeroPresionado(7)" class="btn number">7</button>
        <button @click="numeroPresionado(8)" class="btn number">8</button>
        <button @click="numeroPresionado(9)" class="btn number">9</button>
        <button @click="operadorPresionado('/')" class="btn operator">÷</button>

        <button @click="numeroPresionado(4)" class="btn number">4</button>
        <button @click="numeroPresionado(5)" class="btn number">5</button>
        <button @click="numeroPresionado(6)" class="btn number">6</button>
        <button @click="operadorPresionado('*')" class="btn operator">×</button>

        <button @click="numeroPresionado(1)" class="btn number">1</button>
        <button @click="numeroPresionado(2)" class="btn number">2</button>
        <button @click="numeroPresionado(3)" class="btn number">3</button>
        <button @click="operadorPresionado('-')" class="btn operator">−</button>

        <button @click="numeroPresionado(0)" class="btn number zero">0</button>
        <button @click="numeroPresionado('.')" class="btn number">.</button>
        <button @click="operadorPresionado('+')" class="btn operator">+</button>

        <button @click="resetPresionado()" class="btn clear">C</button>
        <button @click="igualPresionado()" class="btn equal">=</button>

      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView',
  data() {
    return {
      display: '0',
      operador: null,
      numero1: null,
      numero2: null,
      resultado: null,
    };
  },
  methods: {
    numeroPresionado(numero) {
      numero = numero.toString();
      if (this.operador === null) {
        if (numero === '.' && this.numero1 && this.numero1.includes('.')) return;
        if (this.numero1 === null) {
          this.numero1 = numero;
        } else {
          this.numero1 += numero;
        }
        this.display = this.numero1;
      } else {
        if (numero === '.' && this.numero2 && this.numero2.includes('.')) return;
        if (this.numero2 === null) {
          this.numero2 = numero;
        } else {
          this.numero2 += numero;
        }
        this.display = this.numero1 + this.operador + this.numero2;
      }
    },
    resetPresionado() {
      this.display = '0';
      this.operador = null;
      this.numero1 = null;
      this.numero2 = null;
      this.resultado = null;
    },
    operadorPresionado(operador) {
      if (this.display === '0') return;
      if (this.operador !== null) return;
      this.operador = operador;
      this.display += operador;
    },
    igualPresionado() {
      if (this.display === '0' || this.operador === null || this.numero2 === null) return;

      const num1 = parseFloat(this.numero1);
      const num2 = parseFloat(this.numero2);
      let resultado = 0;

      switch (this.operador) {
        case '+':
          resultado = num1 + num2;
          break;
        case '-':
          resultado = num1 - num2;
          break;
        case '*':
          resultado = num1 * num2;
          break;
        case '/':
          resultado = num1 / num2;
          break;
      }

      this.display = resultado.toString();
      this.numero1 = this.display;
      this.numero2 = null;
      this.operador = null;
    },
  },
};
</script>

<style scoped>
/* ===== FONDO ===== */
.futuristic-bg {
  min-height: 100vh;
  background: #373B44;
  background: -webkit-linear-gradient(to right, #4286f4, #373B44);
  background: linear-gradient(to right, #4286f4, #373B44);
  

  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.futuristic-calculator {
  width: 100%;
  max-width: 520px;

  padding: 32px;
  border-radius: 32px;
  background: linear-gradient(145deg,
      rgba(255, 255, 255, 0.14),
      rgba(255, 255, 255, 0.04));
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  box-shadow:
    0 0 120px rgba(90, 247, 255, 0.35),
    inset 0 0 35px rgba(255, 255, 255, 0.12);
}


.futuristic-display {
  height: 100px;
  background: linear-gradient(180deg, #03051c, #0a1250);
  color: #5af7ff;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0 28px;
  font-size: 38px;
  font-weight: 300;
  border-radius: 22px;
  margin-bottom: 28px;
  letter-spacing: 1px;
  box-shadow:
    inset 0 0 28px rgba(0, 0, 0, 0.95),
    0 0 30px rgba(90, 247, 255, 0.6);
}


.futuristic-buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.btn {
  height: 74px;
  border-radius: 20px;
  border: none;
  cursor: pointer;
  font-size: 22px;
  font-weight: 500;
  color: #e8fbff;
  background: linear-gradient(145deg,
      rgba(255, 255, 255, 0.16),
      rgba(255, 255, 255, 0.05));
  box-shadow:
    0 10px 22px rgba(0, 0, 0, 0.65),
    inset 0 0 14px rgba(255, 255, 255, 0.18);
  transition: transform 0.08s ease, box-shadow 0.08s ease;
}

.btn:hover {
  box-shadow:
    0 0 26px rgba(90, 247, 255, 0.45);
}

.btn:active {
  transform: scale(0.95);
}


.number {
  color: #e6faff;
}


.operator {
  color: #d0b3ff;
  box-shadow:
    0 0 22px rgba(179, 136, 255, 0.6);
}


.equal {
  grid-column: span 2;
  font-size: 28px;
  color: #050510;
  background: linear-gradient(145deg, #5af7ff, #4a6cff);
  box-shadow:
    0 0 45px rgba(90, 247, 255, 1);
}


.clear {
  grid-column: span 2;
  background: linear-gradient(145deg, #ff5c8a, #c2185b);
  box-shadow:
    0 0 40px rgba(255, 92, 138, 0.95);
  color: #fff;
}


.zero {
  grid-column: span 2;
}


@media (max-width: 600px) {
  .futuristic-calculator {
    max-width: 100%;
    padding: 24px;
  }

  .btn {
    height: 64px;
    font-size: 20px;
  }

  .futuristic-display {
    height: 84px;
    font-size: 30px;
  }
}
</style>
