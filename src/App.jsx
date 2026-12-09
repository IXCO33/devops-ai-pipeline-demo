// Prueba de pipeline DevOps con revisión automática Gemini
import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Users,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Upload,
  Download,
  Plus,
  Sparkles,
  Filter,
  RotateCcw,
  BarChart3,
  PieChart,
  TrendingUp,
  Box,
  Edit3,
  Trash2,
  Save,
  X,
  Search,
  SlidersHorizontal,
  FileSpreadsheet,
  ShieldAlert,
  UserPlus,
  Calendar
} from 'lucide-react';

// Paleta institucional H3
// Rojo H3: #C8102E | Carmesí oscuro: #99001A | Pizarra ejecutiva: #1E293B | Fondo: #F4F5F7 | Tarjetas: #FFFFFF

const INITIAL_RESOURCES = [
  {
    id: 'REC-001',
    nombre: 'CARLOS ALFARO',
    rol: 'Ingeniero Senior de Proyectos / BD',
    area: 'Bases de Datos y Operaciones',
    horasDia: 8,
    fueraHorarioBase: 17.55,
    activo: true
  },
  {
    id: 'REC-002',
    nombre: 'CHRISTIAN ARENAS',
    rol: 'Ingeniero de Proyectos / Cloud & BD',
    area: 'Cloud, BD y Soporte',
    horasDia: 8,
    fueraHorarioBase: 19.60,
    activo: true
  },
  {
    id: 'REC-003',
    nombre: 'MARIBEL RAMIREZ',
    rol: 'Especialista de Proyectos / Oracle & SysAdmin',
    area: 'Administración de Sistemas y BD',
    horasDia: 8,
    fueraHorarioBase: 37.50,
    activo: true
  },
  {
    id: 'REC-004',
    nombre: 'OMAR POBLANO',
    rol: 'Ingeniero de Proyectos / Operaciones & BD',
    area: 'Operaciones y Alta Disponibilidad',
    horasDia: 8,
    fueraHorarioBase: 32.45,
    activo: true
  },
  {
    id: 'REC-005',
    nombre: 'YAZMIN FLORES',
    rol: 'Ingeniera de Proyectos / Monitoreo & Entregas',
    area: 'Monitoreo y Entrega de Servicios',
    horasDia: 8,
    fueraHorarioBase: 33.32,
    activo: true
  }
];

const PERIOD_PRESETS = {
  historico: {
    id: 'historico',
    label: 'Histórico Documentación (1,248 reg.)',
    diasHabilesDefault: 22,
    rangoTexto: 'Histórico Consolidado (1,248 registros)',
    factorEscala: 1
  },
  mensual_oct: {
    id: 'mensual_oct',
    label: 'Corte Mensual Octubre 2026',
    diasHabilesDefault: 22,
    rangoTexto: '01/10/2026 — 31/10/2026 (22 días hábiles)',
    factorEscala: 0.75
  },
  semana_oct: {
    id: 'semana_oct',
    label: 'Semana Corte (12-16 Oct)',
    diasHabilesDefault: 5,
    rangoTexto: '12/10/2026 — 16/10/2026 (5 días hábiles)',
    factorEscala: 0.20
  }
};

const INITIAL_ACTIVITIES = [
  { id: 'ACT-0001', fecha: '2026-10-02', semana: 'Sem 1 (01-05 Oct)', idRecurso: 'REC-001', recurso: 'CARLOS ALFARO', cliente: 'QUIMMCO', proyecto: 'Soporte BD Productivo', actividad: 'ANÁLISIS / INVESTIGACIÓN', descripcion: 'Diagnóstico de planes de ejecución y optimización de consultas críticas', horaInicio: '09:00', horaFin: '15:00', duracion: 64.50, fueraHorario: false },
  { id: 'ACT-0002', fecha: '2026-10-08', semana: 'Sem 2 (06-11 Oct)', idRecurso: 'REC-001', recurso: 'CARLOS ALFARO', cliente: 'DALTILE', proyecto: 'Continuidad Operativa BD', actividad: 'BD DATAGUARD', descripcion: 'Verificación de sincronización standby, lag y pruebas de switchover', horaInicio: '09:00', horaFin: '14:00', duracion: 52.20, fueraHorario: false },
  { id: 'ACT-0003', fecha: '2026-10-14', semana: 'Sem 3 (12-16 Oct)', idRecurso: 'REC-001', recurso: 'CARLOS ALFARO', cliente: 'H3', proyecto: 'Estándares Servicios Administrados', actividad: 'DOCUMENTACION', descripcion: 'Documentación de runbooks de respaldo y procedimientos de contingencia', horaInicio: '10:00', horaFin: '15:00', duracion: 48.12, fueraHorario: false },
  { id: 'ACT-0004', fecha: '2026-10-19', semana: 'Sem 4 (19-23 Oct)', idRecurso: 'REC-001', recurso: 'CARLOS ALFARO', cliente: 'ALLIANZ', proyecto: 'Monitoreo y Estabilidad', actividad: 'MONITOREO', descripcion: 'Revisión de alertas de tablespace, sesiones bloqueadas y latencia', horaInicio: '09:00', horaFin: '13:00', duracion: 41.60, fueraHorario: false },
  { id: 'ACT-0005', fecha: '2026-10-24', semana: 'Sem 5 (24-31 Oct)', idRecurso: 'REC-001', recurso: 'CARLOS ALFARO', cliente: 'QUIMMCO', proyecto: 'Ventana Nocturna', actividad: 'ANÁLISIS / INVESTIGACIÓN', descripcion: 'Atención de incidencia nocturna en réplica y ajuste de parámetros', horaInicio: '19:30', horaFin: '22:00', duracion: 17.55, fueraHorario: true },

  { id: 'ACT-0006', fecha: '2026-10-03', semana: 'Sem 1 (01-05 Oct)', idRecurso: 'REC-002', recurso: 'CHRISTIAN ARENAS', cliente: 'NAZAN', proyecto: 'Modernización Cloud & BD', actividad: 'APOYO PROYECTOS', descripcion: 'Soporte técnico a despliegue de instancias y pruebas de conectividad', horaInicio: '09:00', horaFin: '14:00', duracion: 51.40, fueraHorario: false },
  { id: 'ACT-0007', fecha: '2026-10-09', semana: 'Sem 2 (06-11 Oct)', idRecurso: 'REC-002', recurso: 'CHRISTIAN ARENAS', cliente: 'OXXO', proyecto: 'Operación Continua', actividad: 'MONITOREO', descripcion: 'Supervisión de métricas de consumo, CPU y colas de procesamiento', horaInicio: '09:00', horaFin: '13:30', duracion: 45.80, fueraHorario: false },
  { id: 'ACT-0008', fecha: '2026-10-15', semana: 'Sem 3 (12-16 Oct)', idRecurso: 'REC-002', recurso: 'CHRISTIAN ARENAS', cliente: 'BMC', proyecto: 'Habilitación Técnica', actividad: 'CAPACITACION', descripcion: 'Transferencia de conocimiento y talleres operativos con el equipo', horaInicio: '10:00', horaFin: '14:00', duracion: 37.23, fueraHorario: false },
  { id: 'ACT-0009', fecha: '2026-10-21', semana: 'Sem 4 (19-23 Oct)', idRecurso: 'REC-002', recurso: 'CHRISTIAN ARENAS', cliente: 'H3', proyecto: 'Alineación Interna', actividad: 'JUNTA INTERNA', descripcion: 'Sincronización de pendientes de proyectos y control de riesgos', horaInicio: '11:00', horaFin: '13:00', duracion: 34.00, fueraHorario: false },
  { id: 'ACT-0010', fecha: '2026-10-27', semana: 'Sem 5 (24-31 Oct)', idRecurso: 'REC-002', recurso: 'CHRISTIAN ARENAS', cliente: 'NAZAN', proyecto: 'Mantenimiento Fuera de Horario', actividad: 'APOYO PROYECTOS', descripcion: 'Ejecución de ventana programada posterior a las 18:00 hrs', horaInicio: '18:30', horaFin: '21:30', duracion: 19.60, fueraHorario: true },

  { id: 'ACT-0011', fecha: '2026-10-02', semana: 'Sem 1 (01-05 Oct)', idRecurso: 'REC-003', recurso: 'MARIBEL RAMIREZ', cliente: 'DALTILE', proyecto: 'Administración Oracle Enterprise', actividad: 'ANÁLISIS / INVESTIGACIÓN', descripcion: 'Análisis de desempeño en instancias Oracle y tuning de memoria', horaInicio: '09:00', horaFin: '15:00', duracion: 68.20, fueraHorario: false },
  { id: 'ACT-0012', fecha: '2026-10-07', semana: 'Sem 2 (06-11 Oct)', idRecurso: 'REC-003', recurso: 'MARIBEL RAMIREZ', cliente: 'QUIMMCO', proyecto: 'Gobierno y Documentación', actividad: 'DOCUMENTACION', descripcion: 'Actualización de matriz de ambientes, parches y topología de red', horaInicio: '09:00', horaFin: '14:00', duracion: 54.15, fueraHorario: false },
  { id: 'ACT-0013', fecha: '2026-10-13', semana: 'Sem 3 (12-16 Oct)', idRecurso: 'REC-003', recurso: 'MARIBEL RAMIREZ', cliente: 'FRAGUA', proyecto: 'Soporte Especializado', actividad: 'PREPARACIÓN ENTREGA DE SERVICIOS', descripcion: 'Validación de checklists y evidencias previas a entrega de servicio', horaInicio: '09:30', horaFin: '14:00', duracion: 46.22, fueraHorario: false },
  { id: 'ACT-0014', fecha: '2026-10-20', semana: 'Sem 4 (19-23 Oct)', idRecurso: 'REC-003', recurso: 'MARIBEL RAMIREZ', cliente: 'H3', proyecto: 'Coordinación Operativa', actividad: 'JUNTA INTERNA', descripcion: 'Revisión de estatus de incidentes, cambios y asignaciones', horaInicio: '10:00', horaFin: '12:00', duracion: 35.00, fueraHorario: false },
  { id: 'ACT-0015', fecha: '2026-10-26', semana: 'Sem 5 (24-31 Oct)', idRecurso: 'REC-003', recurso: 'MARIBEL RAMIREZ', cliente: 'DALTILE', proyecto: 'Intervención Nocturna', actividad: 'ANÁLISIS / INVESTIGACIÓN', descripcion: 'Soporte correctivo y validación de respaldos en horario extendido', horaInicio: '18:30', horaFin: '22:30', duracion: 37.50, fueraHorario: true },

  { id: 'ACT-0016', fecha: '2026-10-01', semana: 'Sem 1 (01-05 Oct)', idRecurso: 'REC-004', recurso: 'OMAR POBLANO', cliente: 'QUIMMCO', proyecto: 'Operaciones Críticas', actividad: 'ANÁLISIS / INVESTIGACIÓN', descripcion: 'Resolución de eventos de alta prioridad y análisis causa raíz', horaInicio: '09:00', horaFin: '15:30', duracion: 76.40, fueraHorario: false },
  { id: 'ACT-0017', fecha: '2026-10-06', semana: 'Sem 2 (06-11 Oct)', idRecurso: 'REC-004', recurso: 'OMAR POBLANO', cliente: 'OXXO', proyecto: 'Monitoreo Operativo', actividad: 'MONITOREO', descripcion: 'Seguimiento continuo de alarmas, colas y disponibilidad de servicios', horaInicio: '09:00', horaFin: '14:00', duracion: 55.30, fueraHorario: false },
  { id: 'ACT-0018', fecha: '2026-10-12', semana: 'Sem 3 (12-16 Oct)', idRecurso: 'REC-004', recurso: 'OMAR POBLANO', cliente: 'ROSHFRANS', proyecto: 'Iniciativas de Mejora', actividad: 'APOYO PROYECTOS', descripcion: 'Acompañamiento a liberación de cambios y pruebas de validación', horaInicio: '09:30', horaFin: '14:00', duracion: 45.80, fueraHorario: false },
  { id: 'ACT-0019', fecha: '2026-10-18', semana: 'Sem 4 (19-23 Oct)', idRecurso: 'REC-004', recurso: 'OMAR POBLANO', cliente: 'H3', proyecto: 'Fortalecimiento Técnico', actividad: 'CAPACITACION', descripcion: 'Sesiones técnicas de automatización y operación de bases de datos', horaInicio: '10:00', horaFin: '13:00', duracion: 38.50, fueraHorario: false },
  { id: 'ACT-0020', fecha: '2026-10-25', semana: 'Sem 5 (24-31 Oct)', idRecurso: 'REC-004', recurso: 'OMAR POBLANO', cliente: 'QUIMMCO', proyecto: 'Guardia y Ventanas', actividad: 'MONITOREO', descripcion: 'Atención de alertas y ventanas operativas fuera del horario laboral', horaInicio: '19:00', horaFin: '22:30', duracion: 32.45, fueraHorario: true },

  { id: 'ACT-0021', fecha: '2026-10-02', semana: 'Sem 1 (01-05 Oct)', idRecurso: 'REC-005', recurso: 'YAZMIN FLORES', cliente: 'H3', proyecto: 'Control de Servicios Administrados', actividad: 'MONITOREO', descripcion: 'Consolidación de indicadores de monitoreo y seguimiento de SLAs', horaInicio: '09:00', horaFin: '14:30', duracion: 62.15, fueraHorario: false },
  { id: 'ACT-0022', fecha: '2026-10-08', semana: 'Sem 2 (06-11 Oct)', idRecurso: 'REC-005', recurso: 'YAZMIN FLORES', cliente: 'NAZAN', proyecto: 'Entrega de Servicios', actividad: 'PREPARACIÓN ENTREGA DE SERVICIOS', descripcion: 'Preparación de entregables ejecutivos, actas y reportes de operación', horaInicio: '09:00', horaFin: '14:00', duracion: 53.40, fueraHorario: false },
  { id: 'ACT-0023', fecha: '2026-10-14', semana: 'Sem 3 (12-16 Oct)', idRecurso: 'REC-005', recurso: 'YAZMIN FLORES', cliente: 'BMC', proyecto: 'Documentación Operativa', actividad: 'DOCUMENTACION', descripcion: 'Estandarización de bitácoras y guías de atención a incidentes', horaInicio: '10:00', horaFin: '14:00', duracion: 46.76, fueraHorario: false },
  { id: 'ACT-0024', fecha: '2026-10-22', semana: 'Sem 4 (19-23 Oct)', idRecurso: 'REC-005', recurso: 'YAZMIN FLORES', cliente: 'ALLIANZ', proyecto: 'Seguimiento de Avances', actividad: 'APOYO PROYECTOS', descripcion: 'Apoyo en coordinación de actividades y cierre de pendientes', horaInicio: '09:30', horaFin: '13:00', duracion: 38.00, fueraHorario: false },
  { id: 'ACT-0025', fecha: '2026-10-28', semana: 'Sem 5 (24-31 Oct)', idRecurso: 'REC-005', recurso: 'YAZMIN FLORES', cliente: 'H3', proyecto: 'Cierre Operativo Extendido', actividad: 'PREPARACIÓN ENTREGA DE SERVICIOS', descripcion: 'Cierre de reportes y validaciones fuera de horario regular', horaInicio: '18:30', horaFin: '22:00', duracion: 33.32, fueraHorario: true }
];

const SUGGESTED_QUESTIONS = [
  '¿Quién está libre esta semana?',
  '¿Quién tiene más carga?',
  '¿Quién tiene más horas fuera de horario?',
  '¿Qué clientes concentran más horas?',
  'Resumen ejecutivo para Gerencia'
];

const PIE_COLORS = [
  '#C8102E',
  '#1E293B',
  '#0D9488',
  '#2563EB',
  '#D97706',
  '#7C3AED',
  '#DB2777',
  '#475569',
  '#059669'
];

function computeDurationFromTimes(startStr, endStr, fallbackDuration) {
  if (!startStr || !endStr || !startStr.includes(':') || !endStr.includes(':')) {
    return Number(fallbackDuration) || 0;
  }
  const [sh, sm] = startStr.split(':').map(Number);
  const [eh, em] = endStr.split(':').map(Number);
  if ([sh, sm, eh, em].some((n) => Number.isNaN(n))) {
    return Number(fallbackDuration) || 0;
  }
  const startMin = sh * 60 + sm;
  const endMin = eh * 60 + em;
  if (endMin <= startMin) {
    return Number(fallbackDuration) || 0;
  }
  return Number(((endMin - startMin) / 60).toFixed(2));
}

function isOutsideWorkHours(startStr, endStr, fechaStr) {
  if (fechaStr) {
    const dt = new Date(`${fechaStr}T12:00:00`);
    if (!Number.isNaN(dt.getTime())) {
      const day = dt.getDay();
      if (day === 0 || day === 6) return true;
    }
  }
  if (!startStr || !endStr || !startStr.includes(':') || !endStr.includes(':')) return false;
  const [sh, sm] = startStr.split(':').map(Number);
  const [eh, em] = endStr.split(':').map(Number);
  const startMin = sh * 60 + sm;
  const endMin = eh * 60 + em;
  return startMin < 9 * 60 || endMin > 18 * 60;
}

function getCapacityStatus(ocupacionPct) {
  if (ocupacionPct > 100) {
    return {
      key: 'sobrecarga',
      label: 'Sobrecarga (>100%)',
      badgeBg: 'bg-red-50 text-[#99001A] border-red-200',
      barColor: '#C8102E',
      accentText: 'text-[#C8102E]'
    };
  }
  if (ocupacionPct < 80) {
    return {
      key: 'libre',
      label: 'Tiempo Libre (<80%)',
      badgeBg: 'bg-teal-50 text-teal-800 border-teal-200',
      barColor: '#0D9488',
      accentText: 'text-teal-700'
    };
  }
  return {
    key: 'optimo',
    label: 'Óptimo (80%–100%)',
    badgeBg: 'bg-blue-50 text-blue-800 border-blue-200',
    barColor: '#2563EB',
    accentText: 'text-blue-700'
  };
}

function MultiModeChart({ title, subtitle, data, chartMode, valueSuffix = 'h', primaryColor = '#C8102E' }) {
  const maxVal = useMemo(() => {
    if (!data || data.length === 0) return 1;
    return Math.max(...data.map((d) => Number(d.value) || 0), 1);
  }, [data]);

  const totalVal = useMemo(() => {
    if (!data || data.length === 0) return 0;
    return data.reduce((sum, d) => sum + (Number(d.value) || 0), 0);
  }, [data]);

  const pieSegments = useMemo(() => {
    if (!data || data.length === 0 || totalVal <= 0) return [];
    let cumulative = 0;
    return data.map((item, idx) => {
      const val = Number(item.value) || 0;
      const pct = (val / totalVal) * 100;
      const start = cumulative;
      cumulative += pct;
      return {
        ...item,
        pct,
        start,
        end: cumulative,
        color: item.color || PIE_COLORS[idx % PIE_COLORS.length]
      };
    });
  }, [data, totalVal]);

  const conicGradient = useMemo(() => {
    if (pieSegments.length === 0) return '#E2E8F0 0% 100%';
    return pieSegments
      .map((seg) => `${seg.color} ${seg.start.toFixed(2)}% ${seg.end.toFixed(2)}%`)
      .join(', ');
  }, [pieSegments]);

  const lineGeometry = useMemo(() => {
    if (!data || data.length === 0) return { points: '', areaPoints: '', coords: [] };
    const width = 420;
    const height = 180;
    const padX = 28;
    const padY = 22;
    const usableW = Math.max(10, width - padX * 2);
    const usableH = Math.max(10, height - padY * 2);

    const coords = data.map((item, i) => {
      const x =
        data.length === 1
          ? width / 2
          : padX + (i / (data.length - 1)) * usableW;
      const ratio = Math.max(0, (Number(item.value) || 0) / maxVal);
      const y = padY + usableH - ratio * usableH;
      return { x, y, label: item.label, value: Number(item.value) || 0 };
    });

    const points = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
    const areaPoints =
      coords.length > 0
        ? `${coords[0].x.toFixed(1)},${(height - padY).toFixed(1)} ${points} ${coords[coords.length - 1].x.toFixed(1)},${(height - padY).toFixed(1)}`
        : '';

    return { points, areaPoints, coords };
  }, [data, maxVal]);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2 mb-4">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-[#1E293B]">{title}</h3>
            {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#F4F5F7] text-[#1E293B] border border-slate-200 shrink-0">
            Vista: {chartMode}
          </span>
        </div>

        {!data || data.length === 0 ? (
          <div className="h-52 flex items-center justify-center text-xs text-slate-400 bg-slate-50 rounded-lg border border-dashed border-slate-200">
            Sin información para los filtros activos.
          </div>
        ) : chartMode === 'Pastel' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center py-2">
            <div className="flex flex-col items-center justify-center">
              <div
                className="w-40 h-40 rounded-full relative shadow-inner border-4 border-white"
                style={{ background: `conic-gradient(${conicGradient})` }}
                role="img"
                aria-label={title}
              >
                <div className="absolute inset-7 rounded-full bg-white flex flex-col items-center justify-center text-center shadow-xs">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Total</span>
                  <span className="text-sm font-extrabold text-[#1E293B]">
                    {totalVal.toFixed(1)}
                    {valueSuffix}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
              {pieSegments.map((seg) => (
                <div key={seg.label} className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-3 h-3 rounded-xs shrink-0"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span className="truncate font-medium text-slate-700" title={seg.label}>
                      {seg.label}
                    </span>
                  </div>
                  <div className="font-bold text-[#1E293B] shrink-0">
                    {Number(seg.value).toFixed(1)}
                    {valueSuffix}{' '}
                    <span className="text-[11px] font-normal text-slate-500">
                      ({seg.pct.toFixed(0)}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : chartMode === '3D' ? (
          <div className="space-y-3 py-1">
            {data.map((item, idx) => {
              const val = Number(item.value) || 0;
              const pct = Math.max(4, Math.min(100, (val / maxVal) * 100));
              const baseColor = item.color || (idx === 0 ? primaryColor : PIE_COLORS[idx % PIE_COLORS.length]);
              return (
                <div key={item.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-semibold text-slate-800 truncate" title={item.label}>
                      {item.label}
                    </span>
                    <span className="font-bold text-[#1E293B] shrink-0">
                      {val.toFixed(2)}
                      {valueSuffix}
                    </span>
                  </div>
                  <div className="relative h-5 w-full rounded-md bg-slate-100 border border-slate-200 overflow-visible">
                    <div
                      className="h-full rounded-l-md relative transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        background: `linear-gradient(180deg, ${baseColor} 0%, ${baseColor}dd 100%)`,
                        boxShadow: '0 4px 0 rgba(15, 23, 42, 0.22), 3px -2px 0 rgba(0, 0, 0, 0.12)',
                        transform: 'skewX(-12deg)',
                        transformOrigin: 'left bottom'
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : chartMode === 'Líneas' ? (
          <div className="space-y-2">
            <div className="w-full overflow-x-auto">
              <svg viewBox="0 0 420 180" className="w-full h-44 select-none">
                {[0.25, 0.5, 0.75, 1].map((frac) => {
                  const y = 22 + (180 - 44) * (1 - frac);
                  return (
                    <line
                      key={frac}
                      x1="28"
                      y1={y}
                      x2="392"
                      y2={y}
                      stroke="#E2E8F0"
                      strokeDasharray="4 4"
                      strokeWidth="1"
                    />
                  );
                })}
                {lineGeometry.areaPoints && (
                  <polygon
                    points={lineGeometry.areaPoints}
                    fill={primaryColor}
                    fillOpacity="0.12"
                  />
                )}
                {lineGeometry.points && (
                  <polyline
                    fill="none"
                    stroke={primaryColor}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={lineGeometry.points}
                  />
                )}
                {lineGeometry.coords.map((c) => (
                  <g key={c.label}>
                    <circle
                      cx={c.x}
                      cy={c.y}
                      r="4.5"
                      fill="#FFFFFF"
                      stroke={primaryColor}
                      strokeWidth="2.5"
                    />
                    <text
                      x={c.x}
                      y={Math.max(12, c.y - 8)}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="#1E293B"
                    >
                      {c.value.toFixed(1)}
                      {valueSuffix}
                    </text>
                    <text
                      x={c.x}
                      y="174"
                      textAnchor="middle"
                      fontSize="8.5"
                      fill="#64748B"
                    >
                      {String(c.label).split(' ')[0]}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-600 border-t border-slate-100 pt-2">
              {lineGeometry.coords.map((c) => (
                <span key={c.label}>
                  <strong className="text-slate-800">{c.label}:</strong> {c.value.toFixed(2)}
                  {valueSuffix}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3 py-1">
            {data.map((item, idx) => {
              const val = Number(item.value) || 0;
              const pct = Math.max(3, Math.min(100, (val / maxVal) * 100));
              const barColor = item.color || (idx === 0 ? primaryColor : '#1E293B');
              return (
                <div key={item.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-semibold text-slate-800 truncate" title={item.label}>
                      {item.label}
                    </span>
                    <span className="font-bold text-[#1E293B] shrink-0">
                      {val.toFixed(2)}
                      {valueSuffix}
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: barColor }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {itemMetaFooter(data)}
    </div>
  );
}

function itemMetaFooter(data) {
  if (!data || data.length === 0) return null;
  const top = data[0];
  return (
    <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
      <span>Mayor registro: <strong className="text-slate-700">{top.label}</strong></span>
      <span>{data.length} elemento(s)</span>
    </div>
  );
}

export default function App() {
  const [resources, setResources] = useState(INITIAL_RESOURCES);
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
  const [sourceLabel, setSourceLabel] = useState('Plantilla_Horas_ServiciosAdministrados.xlsx');
  const [activeTab, setActiveTab] = useState('tablero');

  const [periodKey, setPeriodKey] = useState('historico');
  const [horasPorDia, setHorasPorDia] = useState(8);
  const [diasHabiles, setDiasHabiles] = useState(22);
  const [customHoursByResource, setCustomHoursByResource] = useState({});

  const [chartMode, setChartMode] = useState('Barras');

  const [selectedResourceId, setSelectedResourceId] = useState('Todos');
  const [selectedClient, setSelectedClient] = useState('Todos');
  const [selectedActivityType, setSelectedActivityType] = useState('Todas');
  const [selectedWeek, setSelectedWeek] = useState('Todas');
  const [onlyOutsideHours, setOnlyOutsideHours] = useState(false);
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const [questionInput, setQuestionInput] = useState('');
  const [assistantResult, setAssistantResult] = useState(null);

  const [editingResourceId, setEditingResourceId] = useState(null);
  const [resourceDraft, setResourceDraft] = useState({});
  const [newResource, setNewResource] = useState({
    id: '',
    nombre: '',
    rol: '',
    area: 'Operaciones y BD',
    horasDia: 8
  });

  const [editingActivityId, setEditingActivityId] = useState(null);
  const [activityDraft, setActivityDraft] = useState({});
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [newActivityForm, setNewActivityForm] = useState({
    fecha: '2026-10-15',
    semana: 'Sem 3 (12-16 Oct)',
    idRecurso: 'REC-001',
    cliente: 'QUIMMCO',
    proyecto: 'Operación Administrada',
    actividad: 'ANÁLISIS / INVESTIGACIÓN',
    descripcion: '',
    horaInicio: '09:00',
    horaFin: '13:00',
    duracion: 4,
    fueraHorario: false
  });

  const [bannerNotice, setBannerNotice] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || window.XLSX) return;
    const script = document.createElement('script');
    script.src = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js';
    script.async = true;
    document.head.appendChild(script);
  }, []);

  const showNotice = (type, text) => {
    setBannerNotice({ type, text });
  };

  const handleSelectPeriod = (nextKey) => {
    setPeriodKey(nextKey);
    const preset = PERIOD_PRESETS[nextKey];
    if (preset) {
      setDiasHabiles(preset.diasHabilesDefault);
    }
  };

  const periodFactor = useMemo(() => {
    return PERIOD_PRESETS[periodKey]?.factorEscala ?? 1;
  }, [periodKey]);

  const uniqueClients = useMemo(() => {
    return ['Todos', ...Array.from(new Set(activities.map((a) => a.cliente).filter(Boolean))).sort()];
  }, [activities]);

  const uniqueActivities = useMemo(() => {
    return ['Todas', ...Array.from(new Set(activities.map((a) => a.actividad).filter(Boolean))).sort()];
  }, [activities]);

  const uniqueWeeks = useMemo(() => {
    return ['Todas', ...Array.from(new Set(activities.map((a) => a.semana).filter(Boolean)))];
  }, [activities]);

  const filteredActivities = useMemo(() => {
    return activities
      .map((act) => ({
        ...act,
        effectiveHours: Number(((Number(act.duracion) || 0) * periodFactor).toFixed(2))
      }))
      .filter((act) => {
        if (selectedResourceId !== 'Todos' && act.idRecurso !== selectedResourceId) return false;
        if (selectedClient !== 'Todos' && act.cliente !== selectedClient) return false;
        if (selectedActivityType !== 'Todas' && act.actividad !== selectedActivityType) return false;
        if (selectedWeek !== 'Todas' && act.semana !== selectedWeek) return false;
        if (onlyOutsideHours && !act.fueraHorario) return false;
        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase();
          const match =
            (act.recurso || '').toLowerCase().includes(q) ||
            (act.cliente || '').toLowerCase().includes(q) ||
            (act.proyecto || '').toLowerCase().includes(q) ||
            (act.actividad || '').toLowerCase().includes(q) ||
            (act.descripcion || '').toLowerCase().includes(q);
          if (!match) return false;
        }
        return true;
      });
  }, [
    activities,
    periodFactor,
    selectedResourceId,
    selectedClient,
    selectedActivityType,
    selectedWeek,
    onlyOutsideHours,
    searchQuery
  ]);

  const resourceSummary = useMemo(() => {
    const activeResources = resources.filter((r) => {
      if (selectedResourceId !== 'Todos' && r.id !== selectedResourceId) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const directMatch =
          r.id.toLowerCase().includes(q) ||
          r.nombre.toLowerCase().includes(q) ||
          r.rol.toLowerCase().includes(q) ||
          (r.area || '').toLowerCase().includes(q);
        const hasAct = filteredActivities.some((a) => a.idRecurso === r.id);
        if (!directMatch && !hasAct) return false;
      }
      return true;
    });

    return activeResources
      .map((res) => {
        const resActs = filteredActivities.filter((a) => a.idRecurso === res.id);
        const horasRegistradas = Number(
          resActs.reduce((acc, item) => acc + (Number(item.effectiveHours) || 0), 0).toFixed(2)
        );

        const horasFueraHorario = Number(
          (
            resActs
              .filter((a) => a.fueraHorario)
              .reduce((acc, item) => acc + (Number(item.effectiveHours) || 0), 0) +
            ((Number(res.fueraHorarioBase) || 0) *
              periodFactor *
              (resActs.some((a) => a.fueraHorario) ? 0 : 1))
          ).toFixed(2)
        );

        const customVal = customHoursByResource[res.id];
        const hasCustom = customVal !== undefined && customVal !== '' && !Number.isNaN(Number(customVal));
        const horasDisponiblesCapacidad = hasCustom
          ? Number(Number(customVal).toFixed(2))
          : Number(((Number(res.horasDia) || horasPorDia) * (Number(diasHabiles) || 1)).toFixed(2));

        const ocupacionPct =
          horasDisponiblesCapacidad > 0
            ? Number(((horasRegistradas / horasDisponiblesCapacidad) * 100).toFixed(1))
            : 0;

        const horasLibres = Number(Math.max(0, horasDisponiblesCapacidad - horasRegistradas).toFixed(2));
        const horasExceso = Number(Math.max(0, horasRegistradas - horasDisponiblesCapacidad).toFixed(2));
        const balanceNeto = Number((horasDisponiblesCapacidad - horasRegistradas).toFixed(2));

        const status = getCapacityStatus(ocupacionPct);

        return {
          ...res,
          horasRegistradas,
          horasDisponiblesCapacidad,
          horasLibres,
          horasExceso,
          balanceNeto,
          horasFueraHorario,
          ocupacionPct,
          hasCustomCapacity: hasCustom,
          status
        };
      })
      .filter((row) => {
        if (statusFilter === 'Todos') return true;
        return row.status.key === statusFilter;
      });
  }, [
    resources,
    selectedResourceId,
    searchQuery,
    filteredActivities,
    periodFactor,
    customHoursByResource,
    horasPorDia,
    diasHabiles,
    statusFilter
  ]);

  const totals = useMemo(() => {
    const totalRegistradas = Number(
      resourceSummary.reduce((s, r) => s + r.horasRegistradas, 0).toFixed(2)
    );
    const totalCapacidad = Number(
      resourceSummary.reduce((s, r) => s + r.horasDisponiblesCapacidad, 0).toFixed(2)
    );
    const totalHorasLibres = Number(
      resourceSummary.reduce((s, r) => s + r.horasLibres, 0).toFixed(2)
    );
    const totalHorasExceso = Number(
      resourceSummary.reduce((s, r) => s + r.horasExceso, 0).toFixed(2)
    );
    const totalFueraHorario = Number(
      resourceSummary.reduce((s, r) => s + r.horasFueraHorario, 0).toFixed(2)
    );
    const ocupacionPromedio =
      totalCapacidad > 0 ? Number(((totalRegistradas / totalCapacidad) * 100).toFixed(1)) : 0;

    const sobrecargadosCount = resourceSummary.filter((r) => r.status.key === 'sobrecarga').length;
    const libresCount = resourceSummary.filter((r) => r.status.key === 'libre').length;

    return {
      totalRegistradas,
      totalCapacidad,
      totalHorasLibres,
      totalHorasExceso,
      totalFueraHorario,
      ocupacionPromedio,
      sobrecargadosCount,
      libresCount
    };
  }, [resourceSummary]);

  const clientSummary = useMemo(() => {
    const map = {};
    filteredActivities.forEach((act) => {
      const cli = (act.cliente || 'SIN CLIENTE').trim().toUpperCase();
      if (!map[cli]) {
        map[cli] = { cliente: cli, horas: 0, registros: 0 };
      }
      map[cli].horas += Number(act.effectiveHours) || 0;
      map[cli].registros += 1;
    });
    return Object.values(map)
      .map((c) => ({ ...c, horas: Number(c.horas.toFixed(2)) }))
      .sort((a, b) => b.horas - a.horas);
  }, [filteredActivities]);

  const activitySummary = useMemo(() => {
    const map = {};
    filteredActivities.forEach((act) => {
      const label = (act.actividad || 'GENERAL').trim();
      if (!map[label]) {
        map[label] = { actividad: label, horas: 0, registros: 0 };
      }
      map[label].horas += Number(act.effectiveHours) || 0;
      map[label].registros += 1;
    });
    return Object.values(map)
      .map((a) => ({ ...a, horas: Number(a.horas.toFixed(2)) }))
      .sort((a, b) => b.horas - a.horas);
  }, [filteredActivities]);

  const resourceChartData = useMemo(
    () =>
      [...resourceSummary]
        .sort((a, b) => b.horasRegistradas - a.horasRegistradas)
        .map((r, idx) => ({
          label: r.nombre,
          value: r.horasRegistradas,
          color: idx === 0 ? '#C8102E' : PIE_COLORS[idx % PIE_COLORS.length]
        })),
    [resourceSummary]
  );

  const clientChartData = useMemo(
    () =>
      clientSummary.slice(0, 9).map((c, idx) => ({
        label: c.cliente,
        value: c.horas,
        color: idx === 0 ? '#C8102E' : PIE_COLORS[(idx + 1) % PIE_COLORS.length]
      })),
    [clientSummary]
  );

  const activityChartData = useMemo(
    () =>
      activitySummary.slice(0, 8).map((a, idx) => ({
        label: a.actividad,
        value: a.horas,
        color: idx === 0 ? '#1E293B' : PIE_COLORS[(idx + 2) % PIE_COLORS.length]
      })),
    [activitySummary]
  );

  const handleAskQuestion = (overrideText) => {
    const raw = (overrideText !== undefined ? overrideText : questionInput).trim();
    if (!raw) return;
    setQuestionInput(raw);
    const q = raw.toLowerCase();

    if (q.includes('libre') || q.includes('disponib') || q.includes('holgura')) {
      const sortedFree = [...resourceSummary].sort((a, b) => b.horasLibres - a.horasLibres);
      const withFree = sortedFree.filter((r) => r.horasLibres > 0 || r.ocupacionPct < 100);
      setAssistantResult({
        title: `Disponibilidad y Tiempo Libre (${PERIOD_PRESETS[periodKey]?.label || 'Vista activa'})`,
        summary:
          withFree.length > 0
            ? `Se identificaron ${withFree.length} recurso(s) con horas libres respecto a la capacidad configurada (${totals.totalHorasLibres.toFixed(1)}h libres en total):`
            : 'Actualmente ningún recurso tiene horas libres por debajo de su capacidad configurada.',
        bullets: withFree.map(
          (r) =>
            `${r.id} · ${r.nombre}: ${r.horasLibres.toFixed(1)}h libres de ${r.horasDisponiblesCapacidad.toFixed(1)}h (${r.ocupacionPct}% ocupado)`
        ),
        actionFilter: 'libre'
      });
      return;
    }

    if (
      q.includes('más carga') ||
      q.includes('mas carga') ||
      q.includes('sobrecarga') ||
      q.includes('pasando') ||
      q.includes('exceso') ||
      q.includes('tope')
    ) {
      const sortedLoad = [...resourceSummary].sort((a, b) => b.ocupacionPct - a.ocupacionPct);
      setAssistantResult({
        title: `Carga y Sobrecarga por Recurso`,
        summary: `Orden de mayor a menor % de ocupación frente a capacidad disponible (${totals.sobrecargadosCount} recurso(s) arriba de 100%):`,
        bullets: sortedLoad.map((r) => {
          const extraText =
            r.horasExceso > 0 ? ` · Exceso: +${r.horasExceso.toFixed(1)}h` : ` · Libre: ${r.horasLibres.toFixed(1)}h`;
          return `${r.id} · ${r.nombre}: ${r.horasRegistradas.toFixed(1)}h / ${r.horasDisponiblesCapacidad.toFixed(1)}h (${r.ocupacionPct}%)${extraText}`;
        }),
        actionFilter: 'sobrecarga'
      });
      return;
    }

    if (q.includes('fuera de horario') || q.includes('nocturn') || q.includes('extra')) {
      const sortedOutside = [...resourceSummary].sort((a, b) => b.horasFueraHorario - a.horasFueraHorario);
      setAssistantResult({
        title: `Horas Fuera de Horario por Recurso`,
        summary: `Total acumulado fuera de horario regular: ${totals.totalFueraHorario.toFixed(2)}h.`,
        bullets: sortedOutside.map(
          (r) => `${r.id} · ${r.nombre}: ${r.horasFueraHorario.toFixed(2)}h fuera de horario`
        ),
        actionFilter: 'Todos'
      });
      return;
    }

    if (q.includes('cliente') || q.includes('cuenta') || q.includes('quimmco') || q.includes('daltile')) {
      setAssistantResult({
        title: `Concentración de Horas por Cliente`,
        summary: `Principales clientes en la vista actual (${clientSummary.length} clientes):`,
        bullets: clientSummary
          .slice(0, 6)
          .map((c) => `${c.cliente}: ${c.horas.toFixed(2)}h (${c.registros} registros)`),
        actionFilter: 'Todos'
      });
      return;
    }

    const topLoad = [...resourceSummary].sort((a, b) => b.horasRegistradas - a.horasRegistradas)[0];
    const topFree = [...resourceSummary].sort((a, b) => b.horasLibres - a.horasLibres)[0];
    setAssistantResult({
      title: `Resumen Ejecutivo para Gerencia — H3`,
      summary: `Ocupación promedio del ${totals.ocupacionPromedio}% (${totals.totalRegistradas.toFixed(1)}h registradas vs ${totals.totalCapacidad.toFixed(1)}h de capacidad), con ${totals.totalHorasLibres.toFixed(1)}h libres y ${totals.totalFueraHorario.toFixed(1)}h fuera de horario.`,
      bullets: [
        topLoad
          ? `Mayor volumen registrado: ${topLoad.nombre} (${topLoad.horasRegistradas.toFixed(1)}h · ${topLoad.ocupacionPct}%).`
          : 'Sin registros.',
        topFree
          ? `Mayor disponibilidad libre: ${topFree.nombre} (${topFree.horasLibres.toFixed(1)}h libres).`
          : 'Sin disponibilidad libre.',
        `Cliente líder en la vista: ${clientSummary[0] ? `${clientSummary[0].cliente} (${clientSummary[0].horas.toFixed(1)}h)` : 'N/A'}.`
      ],
      actionFilter: 'Todos'
    });
  };

  const handleUploadExcel = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const XLSX = window.XLSX;
    if (!XLSX) {
      showNotice('error', 'El motor de Excel aún se está cargando. Intenta de nuevo en unos segundos.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const buffer = new Uint8Array(evt.target.result);
        const wb = XLSX.read(buffer, { type: 'array' });

        const sheetCandidates = [
          'Documentación_Actividades',
          'Actividades_Mensual',
          'Registro_Actividades'
        ];
        const chosenSheet =
          wb.SheetNames.find((name) =>
            sheetCandidates.some((cand) => name.toLowerCase().includes(cand.toLowerCase().slice(0, 12)))
          ) || wb.SheetNames[0];

        const ws = wb.Sheets[chosenSheet];
        const matrix = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
        let headerRowIdx = 0;
        for (let i = 0; i < Math.min(8, matrix.length); i++) {
          const rowStr = (matrix[i] || []).join(' ').toLowerCase();
          if (rowStr.includes('recurso') && (rowStr.includes('duración') || rowStr.includes('duracion') || rowStr.includes('horas') || rowStr.includes('cliente'))) {
            headerRowIdx = i;
            break;
          }
        }

        const headers = (matrix[headerRowIdx] || []).map((h) => String(h || '').trim());
        const dataRows = matrix.slice(headerRowIdx + 1).filter((r) =>
          r && r.some((cell) => String(cell || '').trim() !== '')
        );

        const colIndex = (names) => {
          for (const n of names) {
            const idx = headers.findIndex((h) => h.toLowerCase() === n.toLowerCase());
            if (idx !== -1) return idx;
          }
          for (const n of names) {
            const idx = headers.findIndex((h) => h.toLowerCase().includes(n.toLowerCase()));
            if (idx !== -1) return idx;
          }
          return -1;
        };

        const iFecha = colIndex(['fecha']);
        const iRecurso = colIndex(['recurso', 'nombre', 'colaborador']);
        const iCliente = colIndex(['cliente', 'cuenta']);
        const iProyecto = colIndex(['proyecto']);
        const iActividad = colIndex(['actividad', 'categoria']);
        const iDesc = colIndex(['descripción', 'descripcion', 'detalle']);
        const iInicio = colIndex(['hora inicio', 'inicio']);
        const iFin = colIndex(['hora fin', 'fin']);
        const iDuracion = colIndex(['duración (h)', 'duracion (h)', 'duración', 'duracion', 'horas']);
        const iFuera = colIndex(['fuera de horario', 'fuera horario']);

        const existingByName = new Map(
          resources.map((r) => [r.nombre.trim().toUpperCase(), r])
        );
        const nextResources = [...resources];
        let idCounter = nextResources.length + 1;

        const parsedActs = dataRows
          .map((row, idx) => {
            const recRaw = String(iRecurso >= 0 ? row[iRecurso] : '').trim().toUpperCase();
            if (!recRaw || recRaw === 'TOTAL') return null;

            let resObj = existingByName.get(recRaw);
            if (!resObj) {
              const newId = `REC-${String(idCounter++).padStart(3, '0')}`;
              resObj = {
                id: newId,
                nombre: recRaw,
                rol: 'Ingeniero de Proyectos / Servicios Administrados',
                area: 'Operaciones y Soporte',
                horasDia: horasPorDia,
                fueraHorarioBase: 0,
                activo: true
              };
              existingByName.set(recRaw, resObj);
              nextResources.push(resObj);
            }

            const durVal = Number(iDuracion >= 0 ? row[iDuracion] : 0);
            const duracion = Number.isNaN(durVal) ? 0 : Number(durVal.toFixed(2));
            const outsideCell = String(iFuera >= 0 ? row[iFuera] : '').trim().toLowerCase();
            const horaInicio = String(iInicio >= 0 ? row[iInicio] : '09:00').trim() || '09:00';
            const horaFin = String(iFin >= 0 ? row[iFin] : '10:00').trim() || '10:00';
            const fechaStr = String(iFecha >= 0 ? row[iFecha] : '2026-10-15').trim() || '2026-10-15';

            const fueraHorario =
              outsideCell === 'sí' ||
              outsideCell === 'si' ||
              outsideCell === 'yes' ||
              outsideCell === 'true' ||
              isOutsideWorkHours(horaInicio, horaFin, fechaStr);

            return {
              id: `ACT-${String(idx + 1).padStart(4, '0')}`,
              fecha: fechaStr,
              semana: 'Carga Excel',
              idRecurso: resObj.id,
              recurso: resObj.nombre,
              cliente: String(iCliente >= 0 ? row[iCliente] : 'H3').trim().toUpperCase() || 'H3',
              proyecto: String(iProyecto >= 0 ? row[iProyecto] : 'Proyecto Excel').trim() || 'Proyecto Excel',
              actividad: String(iActividad >= 0 ? row[iActividad] : 'ANÁLISIS / INVESTIGACIÓN').trim() || 'ANÁLISIS / INVESTIGACIÓN',
              descripcion: String(iDesc >= 0 ? row[iDesc] : 'Registro importado desde Excel').trim(),
              horaInicio,
              horaFin,
              duracion,
              fueraHorario
            };
          })
          .filter(Boolean);

        if (parsedActs.length === 0) {
          showNotice('error', `No se encontraron filas válidas en la hoja "${chosenSheet}".`);
          return;
        }

        const cleanedResources = nextResources.map((r) => ({ ...r, fueraHorarioBase: 0 }));
        setResources(cleanedResources);
        setActivities(parsedActs);
        setSourceLabel(`${file.name} (${chosenSheet})`);
        setPeriodKey('historico');
        setSelectedResourceId('Todos');
        setSelectedClient('Todos');
        setSelectedActivityType('Todas');
        setSelectedWeek('Todas');
        setOnlyOutsideHours(false);
        setStatusFilter('Todos');
        setAssistantResult(null);
        showNotice(
          'success',
          `Archivo "${file.name}" cargado correctamente: ${parsedActs.length} actividades y ${cleanedResources.length} recursos con ID único.`
        );
      } catch (err) {
        showNotice('error', `Error al leer el archivo Excel: ${err?.message || 'formato no compatible'}.`);
      }
    };
    reader.readAsArrayBuffer(file);
    e.target.value = '';
  };

  const handleDownloadExcel = () => {
    try {
      const XLSX = window.XLSX;
      if (!XLSX) {
        showNotice('error', 'El motor de Excel aún se está cargando. Intenta de nuevo en unos segundos.');
        return;
      }
      const wb = XLSX.utils.book_new();

      const resumenRows = resourceSummary.map((r) => ({
        ID_Recurso: r.id,
        Recurso: r.nombre,
        Rol_Especialidad: r.rol,
        Horas_Registradas: r.horasRegistradas,
        Horas_Disponibles_Capacidad: r.horasDisponiblesCapacidad,
        Horas_Libres: r.horasLibres,
        Horas_Exceso_Sobrecarga: r.horasExceso,
        Porcentaje_Ocupacion: `${r.ocupacionPct}%`,
        Estatus_Capacidad: r.status.label,
        Horas_Fuera_Horario: r.horasFueraHorario
      }));

      const recursoRows = resources.map((r) => ({
        ID_Recurso: r.id,
        Nombre_Recurso: r.nombre,
        Rol_Especialidad: r.rol,
        Area: r.area || 'Operaciones',
        Horas_Laborables_Dia: r.horasDia || horasPorDia,
        Capacidad_Periodo_Configurada:
          customHoursByResource[r.id] !== undefined && customHoursByResource[r.id] !== ''
            ? Number(customHoursByResource[r.id])
            : (r.horasDia || horasPorDia) * diasHabiles,
        Estado: r.activo === false ? 'Inactivo' : 'Activo'
      }));

      const actividadRows = filteredActivities.map((a) => ({
        ID_Actividad: a.id,
        Fecha: a.fecha,
        Semana: a.semana,
        ID_Recurso: a.idRecurso,
        Recurso: a.recurso,
        Cliente: a.cliente,
        Proyecto: a.proyecto,
        Actividad: a.actividad,
        Descripcion: a.descripcion,
        Hora_Inicio: a.horaInicio,
        Hora_Fin: a.horaFin,
        Duracion_Horas: a.effectiveHours,
        Fuera_de_Horario: a.fueraHorario ? 'Sí' : 'No'
      }));

      const wsResumen = XLSX.utils.json_to_sheet(resumenRows);
      const wsRecursos = XLSX.utils.json_to_sheet(recursoRows);
      const wsActividades = XLSX.utils.json_to_sheet(actividadRows);

      XLSX.utils.book_append_sheet(wb, wsResumen, 'Resumen');
      XLSX.utils.book_append_sheet(wb, wsRecursos, 'Recursos');
      XLSX.utils.book_append_sheet(wb, wsActividades, 'Actividades');

      const baseName = sourceLabel.split(' (')[0].replace(/\.[^/.]+$/, '');
      XLSX.writeFile(wb, `H3_Ocupacion_Capacidad_${baseName}.xlsx`);
      showNotice('success', 'Reporte Excel (.xlsx) descargado con las hojas Resumen, Recursos y Actividades.');
    } catch (err) {
      showNotice('error', 'No fue posible generar el archivo Excel.');
    }
  };

  const beginEditResource = (res) => {
    setEditingResourceId(res.id);
    setResourceDraft({ ...res });
  };

  const saveEditResource = (originalId) => {
    const cleanId = String(resourceDraft.id || '').trim() || originalId;
    const cleanName = String(resourceDraft.nombre || '').trim().toUpperCase();
    if (!cleanName) {
      showNotice('error', 'El nombre del recurso no puede estar vacío.');
      return;
    }
    const nextHorasDia = Math.max(1, Math.min(24, Number(resourceDraft.horasDia) || 8));

    setResources((prev) =>
      prev.map((r) =>
        r.id === originalId
          ? {
              ...r,
              id: cleanId,
              nombre: cleanName,
              rol: String(resourceDraft.rol || r.rol).trim(),
              area: String(resourceDraft.area || r.area).trim(),
              horasDia: nextHorasDia
            }
          : r
      )
    );

    setActivities((prev) =>
      prev.map((act) =>
        act.idRecurso === originalId
          ? { ...act, idRecurso: cleanId, recurso: cleanName }
          : act
      )
    );

    if (cleanId !== originalId && customHoursByResource[originalId] !== undefined) {
      setCustomHoursByResource((prev) => {
        const copy = { ...prev };
        copy[cleanId] = copy[originalId];
        delete copy[originalId];
        return copy;
      });
    }

    if (selectedResourceId === originalId) {
      setSelectedResourceId(cleanId);
    }

    setEditingResourceId(null);
    setResourceDraft({});
    showNotice('success', `Recurso ${cleanId} (${cleanName}) actualizado.`);
  };

  const handleCreateResource = (e) => {
    e.preventDefault();
    const cleanName = newResource.nombre.trim().toUpperCase();
    if (!cleanName) return;
    const generatedId =
      newResource.id.trim() || `REC-${String(resources.length + 1).padStart(3, '0')}`;

    if (resources.some((r) => r.id.toLowerCase() === generatedId.toLowerCase())) {
      showNotice('error', `Ya existe un recurso con el ID ${generatedId}.`);
      return;
    }

    const created = {
      id: generatedId,
      nombre: cleanName,
      rol: newResource.rol.trim() || 'Ingeniero de Proyectos',
      area: newResource.area.trim() || 'Operaciones y BD',
      horasDia: Math.max(1, Math.min(24, Number(newResource.horasDia) || 8)),
      fueraHorarioBase: 0,
      activo: true
    };

    setResources((prev) => [...prev, created]);
    setNewResource({
      id: '',
      nombre: '',
      rol: '',
      area: 'Operaciones y BD',
      horasDia: horasPorDia
    });
    showNotice('success', `Nuevo recurso ${created.id} (${created.nombre}) agregado al catálogo.`);
  };

  const handleCreateActivity = (e) => {
    e.preventDefault();
    const resObj = resources.find((r) => r.id === newActivityForm.idRecurso) || resources[0];
    const computedDur =
      Number(newActivityForm.duracion) > 0
        ? Number(newActivityForm.duracion)
        : computeDurationFromTimes(newActivityForm.horaInicio, newActivityForm.horaFin, 1);

    const outside =
      Boolean(newActivityForm.fueraHorario) ||
      isOutsideWorkHours(newActivityForm.horaInicio, newActivityForm.horaFin, newActivityForm.fecha);

    const item = {
      id: `ACT-${String(activities.length + 1).padStart(4, '0')}`,
      fecha: newActivityForm.fecha || '2026-10-15',
      semana: newActivityForm.semana || 'Sem 3 (12-16 Oct)',
      idRecurso: resObj ? resObj.id : 'REC-001',
      recurso: resObj ? resObj.nombre : 'CARLOS ALFARO',
      cliente: (newActivityForm.cliente || 'H3').trim().toUpperCase(),
      proyecto: (newActivityForm.proyecto || 'Operación').trim(),
      actividad: (newActivityForm.actividad || 'ANÁLISIS / INVESTIGACIÓN').trim(),
      descripcion:
        newActivityForm.descripcion.trim() || 'Actividad registrada en el portal de capacidad H3',
      horaInicio: newActivityForm.horaInicio || '09:00',
      horaFin: newActivityForm.horaFin || '13:00',
      duracion: Number(computedDur.toFixed(2)),
      fueraHorario: outside
    };

    setActivities((prev) => [item, ...prev]);
    setShowActivityModal(false);
    setNewActivityForm((prev) => ({ ...prev, descripcion: '', duracion: 4, fueraHorario: false }));
    showNotice('success', `Actividad ${item.id} agregada (${item.duracion}h para ${item.recurso}).`);
  };

  const beginEditActivity = (act) => {
    setEditingActivityId(act.id);
    setActivityDraft({ ...act });
  };

  const saveEditActivity = (id) => {
    const nextDur = Math.max(0, Number(activityDraft.duracion) || 0);
    const nextRes = resources.find((r) => r.id === activityDraft.idRecurso);
    setActivities((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              ...activityDraft,
              idRecurso: nextRes ? nextRes.id : a.idRecurso,
              recurso: nextRes ? nextRes.nombre : activityDraft.recurso,
              cliente: String(activityDraft.cliente || a.cliente).toUpperCase(),
              duracion: Number(nextDur.toFixed(2)),
              fueraHorario: Boolean(activityDraft.fueraHorario)
            }
          : a
      )
    );
    setEditingActivityId(null);
    setActivityDraft({});
    showNotice('success', `Actividad ${id} actualizada.`);
  };

  const deleteActivity = (id) => {
    setActivities((prev) => prev.filter((a) => a.id !== id));
    showNotice('success', `Actividad ${id} eliminada.`);
  };

  const resetAllFilters = () => {
    setSelectedResourceId('Todos');
    setSelectedClient('Todos');
    setSelectedActivityType('Todas');
    setSelectedWeek('Todas');
    setOnlyOutsideHours(false);
    setStatusFilter('Todos');
    setSearchQuery('');
    setAssistantResult(null);
  };

  const restoreWorkbookBaseline = () => {
    setResources(INITIAL_RESOURCES);
    setActivities(INITIAL_ACTIVITIES);
    setSourceLabel('Plantilla_Horas_ServiciosAdministrados.xlsx');
    setPeriodKey('historico');
    setHorasPorDia(8);
    setDiasHabiles(22);
    setCustomHoursByResource({});
    resetAllFilters();
    showNotice('success', 'Datos base de Servicios Administrados restaurados.');
  };

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#1E293B] flex flex-col">
      <header className="bg-[#99001A] text-white border-b-4 border-[#C8102E] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="bg-[#C8102E] border border-white/25 text-white font-black text-2xl px-3.5 py-2 rounded-lg shadow-sm shrink-0">
                H3
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-lg sm:text-2xl font-extrabold tracking-tight">
                    Portal de Ocupación y Capacidad — Servicios Administrados
                  </h1>
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-white/15 px-2.5 py-0.5 rounded-full">
                    Gerencia &amp; Delivery
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-white/85 mt-0.5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 font-medium text-white">
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    {sourceLabel}
                  </span>
                  <span>·</span>
                  <span>{PERIOD_PRESETS[periodKey]?.rangoTexto}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={handleUploadExcel}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#a80c26] border border-white/20 text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-lg transition cursor-pointer shadow-xs"
              >
                <Upload className="w-4 h-4" />
                Cargar Excel (.xlsx)
              </button>

              <button
                type="button"
                onClick={handleDownloadExcel}
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#1E293B] text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-lg transition cursor-pointer shadow-xs"
              >
                <Download className="w-4 h-4 text-[#C8102E]" />
                Descargar Excel (.xlsx)
              </button>

              <button
                type="button"
                onClick={() => setShowActivityModal(true)}
                className="inline-flex items-center gap-1.5 bg-[#1E293B] hover:bg-slate-800 border border-white/20 text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-lg transition cursor-pointer shadow-xs"
              >
                <Plus className="w-4 h-4" />
                + Nueva Actividad
              </button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-white/80 mr-1 inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                Corte de análisis:
              </span>
              {Object.values(PERIOD_PRESETS).map((preset) => {
                const active = periodKey === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPeriod(preset.id)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer ${
                      active
                        ? 'bg-white text-[#99001A] shadow-xs'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={restoreWorkbookBaseline}
              className="inline-flex items-center gap-1.5 text-xs text-white/85 hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restablecer base
            </button>
          </div>
        </div>
      </header>

      {bannerNotice && (
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div
            className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-medium flex items-center justify-between gap-3 border ${
              bannerNotice.type === 'error'
                ? 'bg-red-50 text-[#99001A] border-red-200'
                : 'bg-teal-50 text-teal-900 border-teal-200'
            }`}
          >
            <span>{bannerNotice.text}</span>
            <button
              type="button"
              onClick={() => setBannerNotice(null)}
              className="text-xs font-bold opacity-70 hover:opacity-100 cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      <nav className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('tablero')}
            className={`py-3.5 px-4 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition cursor-pointer ${
              activeTab === 'tablero'
                ? 'border-[#C8102E] text-[#C8102E]'
                : 'border-transparent text-slate-600 hover:text-[#1E293B]'
            }`}
          >
            Tablero y Resumen Ejecutivo
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('recursos')}
            className={`py-3.5 px-4 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition cursor-pointer ${
              activeTab === 'recursos'
                ? 'border-[#C8102E] text-[#C8102E]'
                : 'border-transparent text-slate-600 hover:text-[#1E293B]'
            }`}
          >
            Recursos (ID Único y Edición) · {resources.length}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('bitacora')}
            className={`py-3.5 px-4 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition cursor-pointer ${
              activeTab === 'bitacora'
                ? 'border-[#C8102E] text-[#C8102E]'
                : 'border-transparent text-slate-600 hover:text-[#1E293B]'
            }`}
          >
            Bitácora de Actividades · {filteredActivities.length}
          </button>
        </div>
      </nav>

      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-5 space-y-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs border-l-4 border-l-[#C8102E]">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#1E293B] shrink-0">
              <Sparkles className="w-4 h-4 text-[#C8102E]" />
              <span>Asistente Operativo H3:</span>
            </div>

            <div className="flex-1 flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={questionInput}
                onChange={(e) => setQuestionInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAskQuestion()}
                placeholder='Pregunta libremente: "¿Quién está libre esta semana?", "¿Quién tiene más carga?", "¿Quién tiene más horas fuera de horario?"...'
                className="flex-1 bg-[#F4F5F7] border border-slate-300 focus:border-[#C8102E] focus:bg-white rounded-lg px-3.5 py-2 text-xs sm:text-sm text-[#1E293B] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => handleAskQuestion()}
                className="bg-[#C8102E] hover:bg-[#99001A] text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg transition cursor-pointer shrink-0"
              >
                Preguntar
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 mt-3">
            <span className="text-[11px] font-semibold text-slate-500 mr-1">Consultas sugeridas:</span>
            {SUGGESTED_QUESTIONS.map((qText) => (
              <button
                key={qText}
                type="button"
                onClick={() => handleAskQuestion(qText)}
                className="text-xs font-medium bg-[#F4F5F7] hover:bg-red-50 text-[#1E293B] hover:text-[#99001A] border border-slate-200 hover:border-red-200 px-3 py-1 rounded-full transition cursor-pointer"
              >
                {qText}
              </button>
            ))}
          </div>

          {assistantResult && (
            <div className="mt-4 bg-[#F8FAFC] border border-slate-200 rounded-xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold text-[#99001A]">{assistantResult.title}</h3>
                <div className="flex items-center gap-2">
                  {assistantResult.actionFilter && assistantResult.actionFilter !== 'Todos' && (
                    <button
                      type="button"
                      onClick={() => setStatusFilter(assistantResult.actionFilter)}
                      className="text-xs font-semibold bg-white border border-slate-300 hover:border-[#C8102E] text-[#1E293B] px-2.5 py-1 rounded-md cursor-pointer"
                    >
                      Aplicar filtro en tablero
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setAssistantResult(null)}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    Ocultar
                  </button>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">{assistantResult.summary}</p>
              {assistantResult.bullets?.length > 0 && (
                <ul className="mt-2 space-y-1 text-xs sm:text-sm text-[#1E293B] list-disc list-inside">
                  {assistantResult.bullets.map((b, idx) => (
                    <li key={idx} className="font-medium">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#1E293B]">
              <Filter className="w-3.5 h-3.5 text-[#C8102E]" />
              <span>Filtros de Análisis</span>
            </div>
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-xs font-semibold text-[#C8102E] hover:underline cursor-pointer"
            >
              Limpiar filtros
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Recurso (ID / Nombre)</label>
              <select
                value={selectedResourceId}
                onChange={(e) => setSelectedResourceId(e.target.value)}
                className="w-full bg-[#F4F5F7] border border-slate-300 rounded-lg px-2.5 py-2 text-xs sm:text-sm"
              >
                <option value="Todos">Todos los recursos</option>
                {resources.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.id} — {r.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Cliente</label>
              <select
                value={selectedClient}
                onChange={(e) => setSelectedClient(e.target.value)}
                className="w-full bg-[#F4F5F7] border border-slate-300 rounded-lg px-2.5 py-2 text-xs sm:text-sm"
              >
                {uniqueClients.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Actividad</label>
              <select
                value={selectedActivityType}
                onChange={(e) => setSelectedActivityType(e.target.value)}
                className="w-full bg-[#F4F5F7] border border-slate-300 rounded-lg px-2.5 py-2 text-xs sm:text-sm"
              >
                {uniqueActivities.map((act) => (
                  <option key={act} value={act}>
                    {act}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Semana</label>
              <select
                value={selectedWeek}
                onChange={(e) => setSelectedWeek(e.target.value)}
                className="w-full bg-[#F4F5F7] border border-slate-300 rounded-lg px-2.5 py-2 text-xs sm:text-sm"
              >
                {uniqueWeeks.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Estatus de Capacidad</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-[#F4F5F7] border border-slate-300 rounded-lg px-2.5 py-2 text-xs sm:text-sm"
              >
                <option value="Todos">Todos los estatus</option>
                <option value="libre">Tiempo Libre (&lt;80%)</option>
                <option value="optimo">Óptimo (80%–100%)</option>
                <option value="sobrecarga">Sobrecarga (&gt;100%)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Buscar</label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cliente, actividad, ID..."
                  className="w-full bg-[#F4F5F7] border border-slate-300 rounded-lg pl-8 pr-2.5 py-2 text-xs sm:text-sm"
                />
              </div>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyOutsideHours}
                onChange={(e) => setOnlyOutsideHours(e.target.checked)}
                className="rounded accent-[#C8102E]"
              />
              Mostrar únicamente registros Fuera de Horario
            </label>
            <span className="text-xs text-slate-500">
              Mostrando <strong>{resourceSummary.length}</strong> recurso(s) y{' '}
              <strong>{filteredActivities.length}</strong> actividad(es)
            </span>
          </div>
        </div>
      </section>

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1">
        {activeTab === 'tablero' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#C8102E] p-4 shadow-xs">
                <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500">
                  <span>Horas Registradas</span>
                  <Clock className="w-4 h-4 text-[#C8102E]" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-[#1E293B] mt-1.5">
                  {totals.totalRegistradas.toFixed(1)}h
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Capacidad total: {totals.totalCapacidad.toFixed(1)}h
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-teal-600 p-4 shadow-xs">
                <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500">
                  <span>Tiempo Libre</span>
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-teal-700 mt-1.5">
                  {totals.totalHorasLibres.toFixed(1)}h
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {totals.libresCount} recurso(s) con holgura
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#99001A] p-4 shadow-xs">
                <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500">
                  <span>Exceso / Sobrecarga</span>
                  <AlertTriangle className="w-4 h-4 text-[#C8102E]" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-[#C8102E] mt-1.5">
                  +{totals.totalHorasExceso.toFixed(1)}h
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {totals.sobrecargadosCount} recurso(s) arriba de 100%
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-blue-600 p-4 shadow-xs">
                <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500">
                  <span>% Ocupación Prom.</span>
                  <Users className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-blue-700 mt-1.5">
                  {totals.ocupacionPromedio}%
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Sobre capacidad configurada
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-amber-600 p-4 shadow-xs">
                <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500">
                  <span>Fuera de Horario</span>
                  <ShieldAlert className="w-4 h-4 text-amber-600" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-amber-700 mt-1.5">
                  {totals.totalFueraHorario.toFixed(1)}h
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Fuera de 09:00–18:00 o fin de sem.
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-[#C8102E]" />
                    <h2 className="text-base sm:text-lg font-extrabold text-[#1E293B]">
                      Tiempo Disponible y Capacidad — Quién Está Libre vs. Quién Se Pasa de Tiempo
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Ajusta las horas laborables/día, los días hábiles del periodo o las horas disponibles personalizadas por ingeniero para simular escenarios al instante.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 bg-[#F4F5F7] p-3 rounded-xl border border-slate-200">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500">
                      Horas / Día
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="24"
                      step="0.5"
                      value={horasPorDia}
                      onChange={(e) => setHorasPorDia(Math.max(1, Number(e.target.value) || 8))}
                      className="w-20 bg-white border border-slate-300 rounded-md px-2 py-1 text-xs sm:text-sm font-bold text-[#1E293B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500">
                      Días Hábiles
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="31"
                      value={diasHabiles}
                      onChange={(e) => setDiasHabiles(Math.max(1, Number(e.target.value) || 22))}
                      className="w-20 bg-white border border-slate-300 rounded-md px-2 py-1 text-xs sm:text-sm font-bold text-[#1E293B]"
                    />
                  </div>
                  {Object.keys(customHoursByResource).length > 0 && (
                    <button
                      type="button"
                      onClick={() => setCustomHoursByResource({})}
                      className="text-xs font-semibold text-[#C8102E] hover:underline self-end pb-1 cursor-pointer"
                    >
                      Limpiar horas por persona
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
                {resourceSummary.map((r) => {
                  const visualPct = Math.min(100, Math.max(2, r.ocupacionPct));
                  const customInputVal =
                    customHoursByResource[r.id] !== undefined ? customHoursByResource[r.id] : '';

                  return (
                    <div
                      key={r.id}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[#1E293B] text-white">
                                {r.id}
                              </span>
                              <span className="font-extrabold text-sm text-[#1E293B]">{r.nombre}</span>
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5">{r.rol}</p>
                          </div>
                          <span
                            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border shrink-0 ${r.status.badgeBg}`}
                          >
                            {r.status.label}
                          </span>
                        </div>

                        <div className="mt-3 flex items-baseline justify-between text-xs">
                          <span className="text-slate-600">
                            Registrado: <strong className="text-[#1E293B]">{r.horasRegistradas.toFixed(1)}h</strong>{' '}
                            / {r.horasDisponiblesCapacidad.toFixed(1)}h disp.
                          </span>
                          <span className={`font-extrabold text-sm ${r.status.accentText}`}>
                            {r.ocupacionPct}%
                          </span>
                        </div>

                        <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden mt-1.5">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${visualPct}%`,
                              backgroundColor: r.status.barColor
                            }}
                          />
                        </div>
                      </div>

                      <div className="pt-2.5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div>
                          {r.horasExceso > 0 ? (
                            <span className="font-bold text-[#C8102E]">
                              Se pasa +{r.horasExceso.toFixed(1)}h de capacidad
                            </span>
                          ) : (
                            <span className="font-bold text-teal-700">
                              Tiempo libre: {r.horasLibres.toFixed(1)}h disponibles
                            </span>
                          )}
                          <span className="text-slate-500 ml-1.5">
                            · Fuera horario: {r.horasFueraHorario.toFixed(1)}h
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <label htmlFor={`cap-${r.id}`} className="text-[11px] text-slate-500">
                            Hrs disp.:
                          </label>
                          <input
                            id={`cap-${r.id}`}
                            type="number"
                            min="0"
                            step="1"
                            placeholder={`${r.horasDisponiblesCapacidad}`}
                            value={customInputVal}
                            onChange={(e) =>
                              setCustomHoursByResource((prev) => ({
                                ...prev,
                                [r.id]: e.target.value
                              }))
                            }
                            className="w-20 bg-white border border-slate-300 rounded px-2 py-0.5 text-xs font-semibold text-right"
                            title="Define horas disponibles específicas para este recurso"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 shadow-xs flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm sm:text-base font-extrabold text-[#1E293B]">
                    Visualización Gráfica Interactiva (Barras · Pastel · 3D · Líneas)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Cambia el estilo visual de todas las gráficas con un clic.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 bg-[#F4F5F7] p-1 rounded-lg border border-slate-200">
                  {[
                    { mode: 'Barras', icon: BarChart3 },
                    { mode: 'Pastel', icon: PieChart },
                    { mode: '3D', icon: Box },
                    { mode: 'Líneas', icon: TrendingUp }
                  ].map(({ mode, icon: Icon }) => {
                    const active = chartMode === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setChartMode(mode)}
                        className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-md transition cursor-pointer ${
                          active
                            ? 'bg-[#C8102E] text-white shadow-2xs'
                            : 'text-slate-700 hover:bg-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {mode}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <MultiModeChart
                  title="Horas por Recurso"
                  subtitle="Distribución de horas documentadas por ingeniero"
                  data={resourceChartData}
                  chartMode={chartMode}
                  valueSuffix="h"
                  primaryColor="#C8102E"
                />
                <MultiModeChart
                  title="Horas por Cliente"
                  subtitle="Cuentas principales en Servicios Administrados"
                  data={clientChartData}
                  chartMode={chartMode}
                  valueSuffix="h"
                  primaryColor="#99001A"
                />
                <MultiModeChart
                  title="Horas por Actividad"
                  subtitle="Concentración por tipo de actividad operativa"
                  data={activityChartData}
                  chartMode={chartMode}
                  valueSuffix="h"
                  primaryColor="#1E293B"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2 bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-[#1E293B]">
                      Resumen Ejecutivo por Recurso (Capacidad, Tiempo Libre y Fuera de Horario)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Incluye ID único, horas registradas, horas disponibles, tiempo libre/exceso y fuera de horario.
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#1E293B] text-white text-[11px] uppercase tracking-wider">
                        <th className="py-3 px-3">ID / Recurso</th>
                        <th className="py-3 px-3 text-right">Registradas</th>
                        <th className="py-3 px-3 text-right">Disponible</th>
                        <th className="py-3 px-3 text-right">Libre / Exceso</th>
                        <th className="py-3 px-3 text-right">% Ocup.</th>
                        <th className="py-3 px-3 text-right">Fuera Hor.</th>
                        <th className="py-3 px-3 text-center">Estatus</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                      {resourceSummary.map((r) => (
                        <tr key={r.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-3">
                            <div className="font-bold text-[#1E293B]">{r.nombre}</div>
                            <div className="text-[11px] font-mono text-slate-500">{r.id}</div>
                          </td>
                          <td className="py-2.5 px-3 text-right font-bold text-[#1E293B]">
                            {r.horasRegistradas.toFixed(2)}h
                          </td>
                          <td className="py-2.5 px-3 text-right text-slate-700">
                            {r.horasDisponiblesCapacidad.toFixed(2)}h
                          </td>
                          <td className="py-2.5 px-3 text-right font-bold">
                            {r.horasExceso > 0 ? (
                              <span className="text-[#C8102E]">+{r.horasExceso.toFixed(2)}h</span>
                            ) : (
                              <span className="text-teal-700">{r.horasLibres.toFixed(2)}h libres</span>
                            )}
                          </td>
                          <td className="py-2.5 px-3 text-right font-extrabold">{r.ocupacionPct}%</td>
                          <td className="py-2.5 px-3 text-right text-amber-700 font-semibold">
                            {r.horasFueraHorario.toFixed(2)}h
                          </td>
                          <td className="py-2.5 px-3 text-center whitespace-nowrap">
                            <span
                              className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${r.status.badgeBg}`}
                            >
                              {r.status.label}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {resourceSummary.length > 0 && (
                        <tr className="bg-[#F4F5F7] font-extrabold text-[#1E293B] border-t-2 border-slate-300">
                          <td className="py-3 px-3">TOTAL</td>
                          <td className="py-3 px-3 text-right">
                            {totals.totalRegistradas.toFixed(2)}h
                          </td>
                          <td className="py-3 px-3 text-right">
                            {totals.totalCapacidad.toFixed(2)}h
                          </td>
                          <td className="py-3 px-3 text-right text-teal-800">
                            {totals.totalHorasLibres.toFixed(2)}h libres
                          </td>
                          <td className="py-3 px-3 text-right text-[#C8102E]">
                            {totals.ocupacionPromedio}%
                          </td>
                          <td className="py-3 px-3 text-right text-amber-800">
                            {totals.totalFueraHorario.toFixed(2)}h
                          </td>
                          <td className="py-3 px-3 text-center text-xs">—</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="px-5 py-4 border-b border-slate-200">
                    <h3 className="text-sm sm:text-base font-extrabold text-[#1E293B]">
                      Resumen por Cliente
                    </h3>
                    <p className="text-xs text-slate-500">Horas acumuladas por cuenta</p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#99001A] text-white text-[11px] uppercase tracking-wider">
                          <th className="py-2.5 px-4">Cliente</th>
                          <th className="py-2.5 px-4 text-right">Horas</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                        {clientSummary.map((c) => (
                          <tr key={c.cliente} className="hover:bg-slate-50">
                            <td className="py-2 px-4 font-bold text-[#1E293B]">{c.cliente}</td>
                            <td className="py-2 px-4 text-right font-bold text-[#99001A]">
                              {c.horas.toFixed(2)}h
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="px-5 py-3 bg-[#F4F5F7] border-t border-slate-200 flex items-center justify-between text-xs font-extrabold">
                  <span>Total Clientes</span>
                  <span>
                    {clientSummary.reduce((acc, item) => acc + item.horas, 0).toFixed(2)}h
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'recursos' && (
          <div className="space-y-6">
            <form
              onSubmit={handleCreateResource}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs"
            >
              <div className="flex items-center gap-2 mb-3">
                <UserPlus className="w-4 h-4 text-[#C8102E]" />
                <h2 className="text-base font-extrabold text-[#1E293B]">
                  Agregar Nuevo Recurso al Catálogo
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <input
                  type="text"
                  placeholder="ID Único (ej. REC-006)"
                  value={newResource.id}
                  onChange={(e) => setNewResource({ ...newResource, id: e.target.value })}
                  className="bg-[#F4F5F7] border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm font-mono"
                />
                <input
                  type="text"
                  required
                  placeholder="Nombre del ingeniero"
                  value={newResource.nombre}
                  onChange={(e) => setNewResource({ ...newResource, nombre: e.target.value })}
                  className="bg-[#F4F5F7] border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm"
                />
                <input
                  type="text"
                  placeholder="Rol / Especialidad"
                  value={newResource.rol}
                  onChange={(e) => setNewResource({ ...newResource, rol: e.target.value })}
                  className="bg-[#F4F5F7] border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm"
                />
                <input
                  type="text"
                  placeholder="Área"
                  value={newResource.area}
                  onChange={(e) => setNewResource({ ...newResource, area: e.target.value })}
                  className="bg-[#F4F5F7] border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm"
                />
                <input
                  type="number"
                  min="1"
                  max="24"
                  step="0.5"
                  value={newResource.horasDia}
                  onChange={(e) => setNewResource({ ...newResource, horasDia: e.target.value })}
                  className="bg-[#F4F5F7] border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm"
                  title="Horas laborables por día"
                />
                <button
                  type="submit"
                  className="bg-[#C8102E] hover:bg-[#99001A] text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-lg transition cursor-pointer"
                >
                  + Agregar Recurso
                </button>
              </div>
            </form>

            <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200">
                <h2 className="text-base font-extrabold text-[#1E293B]">
                  Catálogo de Recursos — ID Único y Capacidad Editable
                </h2>
                <p className="text-xs text-slate-500">
                  Edita el ID único, nombre, rol o capacidad diaria; los cambios impactan al instante el tablero, gráficas, asistente y exportación Excel.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#1E293B] text-white text-xs uppercase tracking-wider">
                      <th className="py-3 px-4">ID Único</th>
                      <th className="py-3 px-4">Recurso</th>
                      <th className="py-3 px-4">Rol / Especialidad</th>
                      <th className="py-3 px-4 text-center">Hrs / Día</th>
                      <th className="py-3 px-4 text-right">Registradas</th>
                      <th className="py-3 px-4 text-right">Tiempo Libre</th>
                      <th className="py-3 px-4 text-center">Editar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                    {resourceSummary.map((r) => {
                      const isEditing = editingResourceId === r.id;
                      return (
                        <tr key={r.id} className="hover:bg-slate-50">
                          <td className="py-3 px-4 font-mono font-bold">
                            {isEditing ? (
                              <input
                                type="text"
                                value={resourceDraft.id || ''}
                                onChange={(e) =>
                                  setResourceDraft({ ...resourceDraft, id: e.target.value })
                                }
                                className="w-28 border border-slate-300 rounded px-2 py-1 text-xs font-mono"
                              />
                            ) : (
                              <span className="px-2.5 py-1 rounded bg-slate-100 text-[#1E293B]">
                                {r.id}
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 font-bold text-[#1E293B]">
                            {isEditing ? (
                              <input
                                type="text"
                                value={resourceDraft.nombre || ''}
                                onChange={(e) =>
                                  setResourceDraft({ ...resourceDraft, nombre: e.target.value })
                                }
                                className="w-full border border-slate-300 rounded px-2 py-1 text-xs"
                              />
                            ) : (
                              r.nombre
                            )}
                          </td>
                          <td className="py-3 px-4 text-slate-700">
                            {isEditing ? (
                              <input
                                type="text"
                                value={resourceDraft.rol || ''}
                                onChange={(e) =>
                                  setResourceDraft({ ...resourceDraft, rol: e.target.value })
                                }
                                className="w-full border border-slate-300 rounded px-2 py-1 text-xs"
                              />
                            ) : (
                              r.rol
                            )}
                          </td>
                          <td className="py-3 px-4 text-center font-semibold">
                            {isEditing ? (
                              <input
                                type="number"
                                min="1"
                                max="24"
                                step="0.5"
                                value={resourceDraft.horasDia ?? 8}
                                onChange={(e) =>
                                  setResourceDraft({ ...resourceDraft, horasDia: e.target.value })
                                }
                                className="w-16 border border-slate-300 rounded px-2 py-1 text-xs text-center"
                              />
                            ) : (
                              `${r.horasDia || horasPorDia}h`
                            )}
                          </td>
                          <td className="py-3 px-4 text-right font-bold">
                            {r.horasRegistradas.toFixed(2)}h
                          </td>
                          <td className="py-3 px-4 text-right font-bold text-teal-700">
                            {r.horasLibres.toFixed(2)}h
                          </td>
                          <td className="py-3 px-4 text-center whitespace-nowrap">
                            {isEditing ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => saveEditResource(r.id)}
                                  className="inline-flex items-center gap-1 bg-[#C8102E] text-white text-xs font-semibold px-2.5 py-1 rounded cursor-pointer"
                                >
                                  <Save className="w-3.5 h-3.5" />
                                  Guardar
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingResourceId(null)}
                                  className="inline-flex items-center gap-1 bg-slate-200 text-slate-700 text-xs font-semibold px-2 py-1 rounded cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" />
                                  Cancelar
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => beginEditResource(r)}
                                className="inline-flex items-center gap-1 text-[#C8102E] hover:bg-red-50 font-semibold text-xs px-2.5 py-1 rounded cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                Editar
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bitacora' && (
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-base font-extrabold text-[#1E293B]">
                  Bitácora de Actividades — Servicios Administrados
                </h2>
                <p className="text-xs text-slate-500">
                  Edita horas, clientes, actividades o marca fuera de horario; los totales se recalculan en tiempo real.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowActivityModal(true)}
                className="inline-flex items-center gap-1.5 bg-[#C8102E] hover:bg-[#99001A] text-white text-xs font-bold px-3.5 py-2 rounded-lg cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                + Nueva Actividad
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#99001A] text-white text-xs uppercase tracking-wider">
                    <th className="py-3 px-3">Fecha / Sem</th>
                    <th className="py-3 px-3">ID / Recurso</th>
                    <th className="py-3 px-3">Cliente / Actividad</th>
                    <th className="py-3 px-3">Descripción</th>
                    <th className="py-3 px-3 text-right">Horas</th>
                    <th className="py-3 px-3 text-center">Fuera Hor.</th>
                    <th className="py-3 px-3 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                  {filteredActivities.map((act) => {
                    const isEditing = editingActivityId === act.id;
                    return (
                      <tr key={act.id} className="hover:bg-slate-50">
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <div className="font-semibold text-[#1E293B]">{act.fecha}</div>
                          <div className="text-[11px] text-slate-500">{act.semana}</div>
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="font-bold text-[#1E293B]">{act.recurso}</div>
                          <div className="text-[11px] font-mono text-slate-500">{act.idRecurso}</div>
                        </td>
                        <td className="py-2.5 px-3">
                          {isEditing ? (
                            <div className="space-y-1">
                              <input
                                type="text"
                                value={activityDraft.cliente || ''}
                                onChange={(e) =>
                                  setActivityDraft({ ...activityDraft, cliente: e.target.value })
                                }
                                className="w-full border border-slate-300 rounded px-2 py-1 text-xs"
                              />
                              <input
                                type="text"
                                value={activityDraft.actividad || ''}
                                onChange={(e) =>
                                  setActivityDraft({ ...activityDraft, actividad: e.target.value })
                                }
                                className="w-full border border-slate-300 rounded px-2 py-1 text-xs"
                              />
                            </div>
                          ) : (
                            <>
                              <div className="font-bold text-[#99001A]">{act.cliente}</div>
                              <div className="text-xs text-slate-700">{act.actividad}</div>
                            </>
                          )}
                        </td>
                        <td className="py-2.5 px-3 max-w-xs">
                          {isEditing ? (
                            <input
                              type="text"
                              value={activityDraft.descripcion || ''}
                              onChange={(e) =>
                                setActivityDraft({ ...activityDraft, descripcion: e.target.value })
                              }
                              className="w-full border border-slate-300 rounded px-2 py-1 text-xs"
                            />
                          ) : (
                            <span className="text-slate-700">{act.descripcion}</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-right font-extrabold whitespace-nowrap">
                          {isEditing ? (
                            <input
                              type="number"
                              min="0"
                              step="0.25"
                              value={activityDraft.duracion ?? 0}
                              onChange={(e) =>
                                setActivityDraft({ ...activityDraft, duracion: e.target.value })
                              }
                              className="w-20 border border-slate-300 rounded px-2 py-1 text-xs text-right"
                            />
                          ) : (
                            `${Number(act.effectiveHours).toFixed(2)}h`
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-center whitespace-nowrap">
                          {isEditing ? (
                            <input
                              type="checkbox"
                              checked={Boolean(activityDraft.fueraHorario)}
                              onChange={(e) =>
                                setActivityDraft({
                                  ...activityDraft,
                                  fueraHorario: e.target.checked
                                })
                              }
                              className="accent-[#C8102E]"
                            />
                          ) : act.fueraHorario ? (
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                              Sí
                            </span>
                          ) : (
                            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                              No
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-center whitespace-nowrap">
                          {isEditing ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => saveEditActivity(act.id)}
                                className="p-1.5 bg-[#C8102E] text-white rounded hover:bg-[#99001A] cursor-pointer"
                                title="Guardar"
                              >
                                <Save className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingActivityId(null)}
                                className="p-1.5 bg-slate-200 text-slate-700 rounded cursor-pointer"
                                title="Cancelar"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => beginEditActivity(act)}
                                className="p-1.5 text-[#1E293B] hover:bg-slate-100 rounded cursor-pointer"
                                title="Editar actividad"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteActivity(act.id)}
                                className="p-1.5 text-[#C8102E] hover:bg-red-50 rounded cursor-pointer"
                                title="Eliminar actividad"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {showActivityModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateActivity}
            className="bg-white rounded-xl max-w-lg w-full p-5 sm:p-6 shadow-xl space-y-4 border-t-4 border-t-[#C8102E]"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base sm:text-lg font-extrabold text-[#1E293B]">
                Registrar Nueva Actividad — H3
              </h3>
              <button
                type="button"
                onClick={() => setShowActivityModal(false)}
                className="text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Recurso (ID Único)</label>
                <select
                  value={newActivityForm.idRecurso}
                  onChange={(e) =>
                    setNewActivityForm({ ...newActivityForm, idRecurso: e.target.value })
                  }
                  className="w-full bg-[#F4F5F7] border border-slate-300 rounded-lg px-3 py-2"
                >
                  {resources.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.id} · {r.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Cliente</label>
                <input
                  type="text"
                  required
                  value={newActivityForm.cliente}
                  onChange={(e) =>
                    setNewActivityForm({ ...newActivityForm, cliente: e.target.value })
                  }
                  className="w-full bg-[#F4F5F7] border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Actividad</label>
                <input
                  type="text"
                  required
                  value={newActivityForm.actividad}
                  onChange={(e) =>
                    setNewActivityForm({ ...newActivityForm, actividad: e.target.value })
                  }
                  className="w-full bg-[#F4F5F7] border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Duración (Horas)</label>
                <input
                  type="number"
                  min="0.25"
                  step="0.25"
                  required
                  value={newActivityForm.duracion}
                  onChange={(e) =>
                    setNewActivityForm({ ...newActivityForm, duracion: e.target.value })
                  }
                  className="w-full bg-[#F4F5F7] border border-slate-300 rounded-lg px-3 py-2 font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Fecha</label>
                <input
                  type="date"
                  value={newActivityForm.fecha}
                  onChange={(e) =>
                    setNewActivityForm({ ...newActivityForm, fecha: e.target.value })
                  }
                  className="w-full bg-[#F4F5F7] border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>

              <div className="flex items-end pb-2">
                <label className="inline-flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newActivityForm.fueraHorario}
                    onChange={(e) =>
                      setNewActivityForm({ ...newActivityForm, fueraHorario: e.target.checked })
                    }
                    className="accent-[#C8102E]"
                  />
                  Fuera de horario regular
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-1">
                Descripción de la actividad
              </label>
              <input
                type="text"
                required
                placeholder="Detalle técnico o seguimiento operativo..."
                value={newActivityForm.descripcion}
                onChange={(e) =>
                  setNewActivityForm({ ...newActivityForm, descripcion: e.target.value })
                }
                className="w-full bg-[#F4F5F7] border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowActivityModal(false)}
                className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-slate-200 text-slate-700 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-[#C8102E] hover:bg-[#99001A] text-white cursor-pointer"
              >
                Guardar Actividad
              </button>
            </div>
          </form>
        </div>
      )}

      <footer className="bg-[#1E293B] text-white/85 text-xs py-4 px-4 sm:px-6 lg:px-8 mt-auto border-t-2 border-[#C8102E]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="font-semibold text-white">
            H3 · Portal de Ocupación y Capacidad — Servicios Administrados
          </div>
          <div className="text-white/70">
            Carga y exportación Excel (.xlsx) · Capacidad y tiempo libre en vivo · Listo para Docker/Linux
          </div>
        </div>
      </footer>
    </div>
  );
}
