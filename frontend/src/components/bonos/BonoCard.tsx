'use client';

import type { BondCardProps } from '@/lib/types';
import { bonoTemplates, type TipoBono } from '@/lib/utils/bonoTemplates';
import { formatMonto } from '@/lib/utils/exportBonoPDF';

export default function BonoCard({ row, mes, expira, tipo = 'regalo' }: BondCardProps & { tipo?: TipoBono }) {
  const plantilla = bonoTemplates[tipo];
  return (
    <div
      className="bond-card"
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: plantilla.aspectRatio,
        backgroundImage: `url(${plantilla.imagen})`,
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat',
        overflow: 'hidden',
      }}
    >
      {/* Mes */}
      <div style={{
        position: 'absolute', ...plantilla.mes,
        fontSize: 'clamp(7px, 1.4vw, 15px)', fontWeight: '400', color: '#1a1a1a', whiteSpace: 'nowrap',
      }}>
        {mes}
      </div>

      {/* Padre */}
      <div style={{
        position: 'absolute', ...plantilla.padre,
        fontSize: 'clamp(6px, 1.2vw, 13px)', fontWeight: '400', color: '#1a1a1a',
        maxWidth: '28%', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
      }}>
        {row.padre}
      </div>

      {/* Cédula */}
      <div style={{
        position: 'absolute', ...plantilla.cedula,
        fontSize: 'clamp(6px, 1.2vw, 13px)', fontWeight: '400', color: '#1a1a1a',
        maxWidth: '18%', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
      }}>
        {row.cedula}
      </div>

      {/* Beneficiario */}
      <div style={{
        position: 'absolute', ...plantilla.beneficiario,
        fontSize: 'clamp(6px, 1.2vw, 13px)', fontWeight: '400', color: '#1a1a1a',
        maxWidth: '26%', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
      }}>
        {row.beneficiario}
      </div>

      {/* Código */}
      <div style={{
        position: 'absolute', ...plantilla.codigo,
        fontSize: 'clamp(6px, 1.2vw, 13px)', fontWeight: '400', color: '#1a1a1a', whiteSpace: 'nowrap',
      }}>
        {row.codigo}
      </div>

      {/* Monto */}
      <div style={{
        position: 'absolute', ...plantilla.monto,
        fontSize: 'clamp(7px, 1.4vw, 15px)', fontWeight: '400', color: '#1a1a1a', whiteSpace: 'nowrap',
      }}>
        {formatMonto(row.monto)}
      </div>

      {/* Expira */}
      <div style={{
        position: 'absolute', ...plantilla.expira,
        fontSize: 'clamp(6px, 1.2vw, 13px)', fontWeight: '400', color: 'red', whiteSpace: 'nowrap',
      }}>
        {expira}
      </div>
    </div>
  );
}
