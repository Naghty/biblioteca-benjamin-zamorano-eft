import { formatoFecha } from './formato.js'

describe('formatoFecha', () => {
  test('da formato dia, mes y anio en espanol', () => {
    const texto = formatoFecha('2026-12-04')
    expect(texto).toMatch(/04/)
    expect(texto).toMatch(/2026/)
  })
})
