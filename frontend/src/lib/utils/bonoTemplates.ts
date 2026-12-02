export type TipoBono = 'regalo' | 'navidad';

export const bonoTemplates = {
  regalo: {
    imagen: '/bond_template.png',
    aspectRatio: '2000/971',
    mes: { top: '37.3%', left: '44.5%' },
    mesImpresion: { top: '35%', left: '44.5%' },
    padre: { top: '46.3%', left: '32%' },
    cedula: { top: '46.3%', left: '76%' },
    beneficiario: { top: '55.2%', left: '37%' },
    codigo: { top: '55.2%', left: '76%' },
    monto: { top: '64.5%', left: '25%' },
    expira: { top: '80%', left: '66%' },
  },
  navidad: {
    imagen: '/bono_template_navidad.png',
    aspectRatio: '1672/941',
    mes: { top: '33.5%', left: '42%' },
    mesImpresion: { top: '33.5%', left: '42%' },
    padre: { top: '43%', left: '30%' },
    cedula: { top: '43%', left: '75%' },
    beneficiario: { top: '51.5%', left: '35%' },
    codigo: { top: '51.5%', left: '75%' },
    monto: { top: '60%', left: '22%' },
    expira: { top: '73%', left: '66%' },
  },
} as const;
