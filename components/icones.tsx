import type { SVGProps } from 'react'
const T = (p: SVGProps<SVGSVGElement>) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p} />
export const Seta = (p: SVGProps<SVGSVGElement>) => <T width="17" height="17" {...p}><path d="M6 18 18 6M8 6h10v10" /></T>
export const Lupa = () => <T><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></T>
export const Barras = () => <T width="23" height="23"><path d="M4 6h16M4 12h16M4 18h16" /></T>
export const Xis = () => <T><path d="M6 6l12 12M18 6 6 18" /></T>
export const Cima = () => <T><path d="M12 19V5M6 11l6-6 6 6" /></T>
export const Baixo = () => <T width="14" height="14"><path d="m6 9 6 6 6-6" /></T>
export const Esq = () => <T width="26" height="26"><path d="m15 5-7 7 7 7" /></T>
export const Dir = () => <T width="26" height="26"><path d="m9 5 7 7-7 7" /></T>
export const Pessoa = () => <T><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></T>
export const Brilho = () => <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M9.5 2.5 11 6.5l4 1.5-4 1.5-1.5 4L8 9.5 4 8l4-1.5zM3 1l.7 1.8L5.500 3.500l-1.800.7L3 6l-.7-1.800L.5 3.500l1.800-.7zM3 11l.6 1.400 1.400.6-1.400.6L3 15l-.6-1.400L1 13l1.400-.6z" /></svg>
export const Asterisco = () => <svg viewBox="0 0 100 100" stroke="currentColor" strokeWidth="8" aria-hidden="true"><path d="M50 2v96M2 50h96M16 16l68 68M84 16 16 84" /></svg>
export const Certo = () => <svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="#effb53" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none' }}><path d="m1.500 7.500 5 5M6.500 7.500l5 5L21 1.500M10.500 6 14.500 1.500" /></svg>
export const Visto = () => <T width="15" height="15" stroke="#effb53" strokeWidth="2.600" style={{ flex: 'none' }}><path d="m4 13 5 5L20 6" /></T>
/** Selo de borda ondulada: 12 lóbulos calculados, sem imagem. */
export function Onda() {
  const n = 144, p = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, r = 46 + 3.2 * Math.cos(12 * a); return `${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}` })
  return <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d={`M${p.join('L')}Z`} /></svg>
}
export const GitHub = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.800A10.300 10.300 0 0 0 8.700 21.900c.5.1.7-.2.7-.5v-1.900c-2.900.6-3.500-1.200-3.500-1.200-.5-1.200-1.100-1.500-1.100-1.500-.9-.6.1-.6.1-.6 1 .1 1.600 1.100 1.600 1.100.9 1.600 2.400 1.100 3 .9.1-.7.4-1.100.7-1.400-2.300-.3-4.700-1.100-4.700-5.100 0-1.100.4-2 1.100-2.800-.1-.3-.5-1.300.1-2.800 0 0 .9-.3 2.800 1.100a9.800 9.800 0 0 1 5.200 0c1.900-1.300 2.800-1.100 2.800-1.100.6 1.500.2 2.500.1 2.800.7.7 1.100 1.600 1.100 2.800 0 3.900-2.400 4.800-4.700 5.100.4.3.7.9.7 1.900v2.800c0 .3.2.6.7.5A10.300 10.300 0 0 0 12 1.800z" /></svg>
export const LinkedIn = () => <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 8.700h4V21H3zM5 2.700a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600zM9.500 8.700h3.800v1.700c.6-1 1.900-2 3.800-2 4 0 4.700 2.600 4.700 6V21h-4v-5.900c0-1.400 0-3.200-2-3.200s-2.300 1.500-2.300 3.100V21h-4z" /></svg>
export const Globo = () => <T><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18" /></T>
