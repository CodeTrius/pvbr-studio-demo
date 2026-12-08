"use strict";
const form = document.getElementById("estimate");
const format = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1, minimumFractionDigits: 1 });
const formatAnnual = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });
function calculate(event) {
  if (event) event.preventDefault();
  if (!form.reportValidity()) return;
  const power = document.getElementById("power").valueAsNumber;
  const irradiation = document.getElementById("irradiation").valueAsNumber;
  const pr = document.getElementById("pr").valueAsNumber;
  if (![power, irradiation, pr].every(Number.isFinite) || power < 0.1 || power > 100000 || irradiation < 0 || irradiation > 15 || pr < 0 || pr > 100) return;
  const energy = power * irradiation * pr / 100;
  document.getElementById("daily").textContent = format.format(energy) + " kWh/dia";
  document.getElementById("annual").textContent = formatAnnual.format(energy * 365) + " kWh/ano, supondo 365 dias iguais.";
}
form.addEventListener("submit", calculate);
