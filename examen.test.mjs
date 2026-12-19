import test from 'node:test'
import assert from 'node:assert/strict'

function calcularPorcentajeHoras(presupuestoHoras, sesionesMinutos) {
  if (presupuestoHoras <= 0) return 0
  const totalMinutos = sesionesMinutos.reduce((acc, min) => acc + min, 0)
  const horasUsadas = totalMinutos / 60
  return Math.round((horasUsadas / presupuestoHoras) * 100)
}

test('El porcentaje de horas usadas aumenta correctamente al registrar una nueva sesión', () => {
  const presupuesto = 8 // 8 horas de presupuesto
  const sesionesAntes = [120, 120] // 240 min = 4 h -> 50%
  assert.equal(calcularPorcentajeHoras(presupuesto, sesionesAntes), 50)

  const sesionesDespues = [...sesionesAntes, 60] // +60 min = 5 h -> 63%
  assert.equal(calcularPorcentajeHoras(presupuesto, sesionesDespues), 63)
})