import { useId } from 'react';

/* Trazo de la G y la S (Archivo 800 ancha, convertida a curvas para no depender de la fuente) */
const TRAZO_GS = 'M101.2 98.6Q81.6 98.6 71.5 87Q61.5 75.4 61.5 51.6Q61.5 36 66.6 25.6Q71.7 15.2 81.4 9.9Q91.1 4.7 104.7 4.7Q113 4.7 120.3 6.8Q127.5 9 133 13.1Q138.5 17.3 141.5 23.6Q144.5 29.9 144.5 38.5H124.9Q124.9 34.8 123.3 32.1Q121.7 29.3 119.1 27.5Q116.4 25.7 112.9 24.8Q109.4 23.9 105.5 23.9Q100 23.9 95.5 25.5Q91.1 27 88.1 30.3Q85.1 33.6 83.6 38.4Q82.1 43.1 82.1 49.3V53.8Q82.1 62.5 84.7 68.2Q87.2 73.9 92.2 76.7Q97.1 79.4 104.4 79.4Q110.5 79.4 115.1 77.7Q119.7 75.9 122.3 72.5Q124.9 69.1 124.9 64.4V63.7H102.6V46.8H144.6V97H132.8L130.9 86.8Q127.3 90.8 122.8 93.4Q118.3 96.1 113 97.3Q107.6 98.6 101.2 98.6ZM191.6 98.6Q183.8 98.6 176.9 97.2Q170.1 95.8 164.9 92.4Q159.8 89.1 156.8 83.3Q153.9 77.5 153.9 68.8Q153.9 68.4 153.9 67.9Q153.9 67.4 154 66.9H173.7Q173.6 67.4 173.5 68Q173.4 68.6 173.4 69.1Q173.4 73.2 175.6 75.7Q177.7 78.1 181.4 79.1Q185.2 80.1 190.3 80.1Q192.7 80.1 195 79.9Q197.3 79.7 199.3 79.2Q201.3 78.7 202.8 77.7Q204.4 76.7 205.3 75.3Q206.2 73.9 206.2 71.9Q206.2 69 204 67.2Q201.8 65.5 198.3 64.3Q194.7 63.1 190.2 62.1Q185.6 61.1 180.8 59.9Q176 58.7 171.4 56.7Q166.9 54.8 163.3 51.7Q159.7 48.6 157.6 43.8Q155.5 39.1 155.5 32.2Q155.5 25.1 158.1 19.8Q160.7 14.6 165.5 11.3Q170.3 7.9 176.7 6.3Q183 4.7 190.4 4.7Q197.7 4.7 204 6.3Q210.3 7.9 214.8 11.3Q219.4 14.6 221.9 19.8Q224.5 24.9 224.6 31.9V33.5H205.1V32.6Q205.1 29.7 203.5 27.4Q201.8 25.2 198.7 23.9Q195.6 22.6 191.1 22.6Q186.1 22.6 182.7 23.5Q179.3 24.4 177.7 26.1Q176.1 27.8 176.1 30.1Q176.1 32.8 178.2 34.6Q180.3 36.3 183.9 37.4Q187.5 38.5 192.1 39.4Q196.6 40.4 201.4 41.6Q206.3 42.7 210.8 44.6Q215.3 46.4 218.9 49.5Q222.6 52.5 224.7 57.1Q226.8 61.8 226.8 68.4Q226.8 79.2 222.2 85.8Q217.6 92.5 209.7 95.5Q201.7 98.6 191.6 98.6Z';

/**
 * Logotipo de IGS: el slab inclinado hace de I, delante de la G y la S, con las rayas de la etiqueta debajo.
 * Las letras toman el color del texto (`currentColor`), así sirve sobre fondo claro u oscuro.
 */
export function LogoIGS({ alto = 52, titulo = 'IGS' }) {
  const id = `logo${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg className="logo-igs" viewBox="-4 -16 234 136" height={alto} width={Math.round((alto * 234) / 136)} role="img" aria-label={titulo}>
      <defs><linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#34558A"/><stop offset=".5" stopColor="#13233A"/><stop offset="1" stopColor="#0D192B"/></linearGradient>
      <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#F0CF7E"/><stop offset="1" stopColor="#C8922F"/></linearGradient>
      <clipPath id={`${id}c`}><rect x="18" y="10" width="92" height="134" rx="12"/></clipPath></defs>
      <ellipse cx="34" cy="106" rx="28" ry="3.2" fill="#000" opacity=".22" />
      <path d={TRAZO_GS} fill="currentColor" />
      <g transform="translate(60 104) skewX(-20)"><rect width="80" height="8" fill="#E3B43A"/><rect x="86" width="80" height="8" fill="#A32F40"/></g>
      <g transform="translate(-8 -14) scale(0.6944 0.8064)"><g transform="rotate(-9 64 77)">
      <rect x="25" y="15" width="92" height="134" rx="12" fill="#070F1C"/>
      <rect x="18" y="10" width="92" height="134" rx="12" fill={`url(#${id}a)`} stroke="#D9A441" strokeWidth="3"/>
      <rect x="23" y="15" width="82" height="124" rx="8" fill="none" stroke="#fff" strokeOpacity=".2" strokeWidth="1.2"/>
      <rect x="27" y="19" width="74" height="32" rx="3" fill={`url(#${id}g)`}/>
      <rect x="35" y="33" width="16" height="4" fill="#13233A"/><rect x="55" y="33" width="16" height="4" fill="#7A1E2C"/>
      <rect x="84" y="25" width="11" height="20" rx="1" fill="none" stroke="#13233A" strokeWidth="1.6"/>
      <rect x="27" y="57" width="74" height="78" rx="4" fill="#0E1A2C"/>
      <rect x="34" y="64" width="60" height="64" rx="3" fill="#24406A" stroke="#F4F1EA" strokeOpacity=".3" strokeWidth="1"/>
      <path d="M40 104 L58 84 L68 94 L76 87 L88 100 L88 104 Z" fill="#3E6299"/><rect x="40" y="110" width="34" height="3" rx="1.5" fill="#D9A441" fillOpacity=".6"/>
      <g clipPath={`url(#${id}c)`}><rect className="logo-brillo" x="22" y="-30" width="18" height="220" fill="#fff" opacity=".18"/></g></g></g>
    </svg>
  );
}
