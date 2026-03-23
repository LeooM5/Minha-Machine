function limpar() {
  octal.innerHTML = ``;
  hexadecimal.innerHTML = ``;
  binario.innerHTML = ``;
  dec.innerHTML = ``;
}

function baseSelecionada() {
  let baseSelecionada = option_base.value;

  if (baseSelecionada == "") {
    alert(`Insira uma base válida`);
  } else if (baseSelecionada == "Oct") {
    converterOctal();
  } else if (baseSelecionada == "Dec") {
    converterDecimal();
  } else if (baseSelecionada == "Hexa") {
    converterHexadecimal();
  } else {
    converterBinario();
  }
}

function converterDecimal() {
  let num = parseInt(numero.value, 10);

  if (isNaN(num)) {
    alert(`Insira números válidos`);
  } else {
    octal.innerHTML = num.toString(8);
    hexadecimal.innerHTML = num.toString(16).toUpperCase();
    binario.innerHTML = num.toString(2);
    dec.innerHTML = num;
  }
}

function converterOctal() {
  let num = parseInt(numero.value, 8);

  if (isNaN(num)) {
    alert("Insira números válidos");
  } else {
    hexadecimal.innerHTML = num.toString(16).toUpperCase();
    binario.innerHTML = num.toString(2);
    dec.innerHTML = num.toString(10);
    octal.innerHTML = num.toString(8);
  }
}

function converterBinario() {
  let num = parseInt(numero.value, 2);

  if (isNaN(num)) {
    alert("Insira números válidos");
  } else {
    octal.innerHTML = num.toString(8);
    hexadecimal.innerHTML = num.toString(16).toUpperCase();
    dec.innerHTML = num.toString(10);
    binario.innerHTML = num.toString(2);
  }
}

function converterHexadecimal() {
  let num = parseInt(numero.value.toUpperCase(), 16);

  if (isNaN(num)) {
    alert("Insira números válidos");
  } else {
    octal.innerHTML = num.toString(8);
    binario.innerHTML = num.toString(2);
    dec.innerHTML = num.toString(10);
    hexadecimal.innerHTML = num.toString(16).toUpperCase();
  }
}
