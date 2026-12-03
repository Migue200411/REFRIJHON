import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Calculator,
  Flame,
  MessageCircle,
  Ruler,
  ShieldAlert,
  Sun,
  Users,
} from 'lucide-react';
import { SpaceIllustration } from '../components/EquipmentIllustration';
import { PageMeta } from '../components/PageMeta';
import { useRefrijhon } from '../context/RefrijhonContext';
import {
  HEAT_EQUIPMENT_OPTIONS,
  SPACE_TYPE_OPTIONS,
  SUN_EXPOSURE_OPTIONS,
  calculateSimplifiedBtu,
} from '../data/refrijhonData';
import { CalculatorInput } from '../types/refrijhon';
import {
  buildCalculatorWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

export function CalculatorPage() {
  const navigate = useNavigate();
  const { config, setPrefillData } = useRefrijhon();

  const [input, setInput] = useState<CalculatorInput>({
    areaM2: 18,
    ceilingHeightM: 2.6,
    peopleCount: 2,
    sunExposure: 'media',
    spaceType: 'dormitorio',
    heatEquipment: 'ninguno',
  });

  const result = calculateSimplifiedBtu(input);
  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappDigits,
    buildCalculatorWhatsAppMessage(input, result)
  );

  // Normalized gauge fill percentage (between 6,000 and 42,000 BTU/h)
  const gaugePercent = Math.min(
    100,
    Math.max(12, Math.round((result.estimatedBtuRaw / 38000) * 100))
  );

  const handleRequestAdvisory = () => {
    setPrefillData({
      serviceId: 'asesoria-climatizacion',
      equipmentType: 'Minisplit',
      btuCapacity: result.btuOptionMatch,
      description: `Cálculo orientativo en sitio web: ${result.summaryText}`,
      sourceLabel:
        'Datos estimados en la Calculadora BTU cargados. Completa tus datos para recibir asesoría personalizada.',
    });
    navigate('/solicitar-servicio?servicio=asesoria');
  };

  return (
    <>
      <PageMeta
        title="Calculadora de Climatización BTU/h | REFRIJHON"
        description="Encuentra el aire ideal para tu espacio. Estima de forma orientativa los BTU/h según área, altura, exposición solar y personas con REFRIJHON."
      />

      {/* Distinct Glacier-to-Ice Engineering Workspace */}
      <section className="experience-mesh-glacier py-12 lg:py-16 border-b border-[#C5F4FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#00B6CE]">
              <Calculator className="w-4 h-4" />
              <span>Herramienta orientativa de capacidad · REFRIJHON</span>
            </div>
            <h1
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#071A29] leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              Encuentra el aire ideal para tu espacio
            </h1>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl">
              Ajusta las características de tu habitación, oficina o local para obtener una estimación orientativa en BTU/h mediante una metodología simplificada.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F4F8FA] flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Controls Column */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Space Type with Bespoke Illustrations */}
              <div className="bg-white rounded-3xl border border-[#C5F4FA] p-6 sm:p-7 shadow-sm space-y-4">
                <h2 className="font-display text-lg font-bold text-[#071A29]">
                  1. Tipo de espacio
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {SPACE_TYPE_OPTIONS.map((sp) => {
                    const active = input.spaceType === sp.id;
                    return (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() =>
                          setInput((prev) => ({ ...prev, spaceType: sp.id }))
                        }
                        className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col items-center text-center gap-2 ${
                          active
                            ? 'border-[#00B6CE] bg-[#F4F8FA] ring-2 ring-[#00B6CE]/20'
                            : 'border-slate-200 bg-white hover:border-[#00B6CE]'
                        }`}
                      >
                        <SpaceIllustration type={sp.id} active={active} />
                        <span className="font-display text-xs sm:text-sm font-bold text-[#071A29]">
                          {sp.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Sliders: Area, Height, People */}
              <div className="bg-white rounded-3xl border border-[#C5F4FA] p-6 sm:p-7 shadow-sm space-y-6">
                <h2 className="font-display text-lg font-bold text-[#071A29]">
                  2. Dimensiones y ocupación
                </h2>

                {/* Area Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <label
                      htmlFor="calc-area"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#071A29]"
                    >
                      <Ruler className="w-4 h-4 text-[#00B6CE]" />
                      <span>Área aproximada</span>
                    </label>
                    <span className="font-mono text-base font-bold text-[#00B6CE] tabular-nums">
                      {input.areaM2} m²
                    </span>
                  </div>
                  <input
                    id="calc-area"
                    type="range"
                    min={8}
                    max={80}
                    step={1}
                    value={input.areaM2}
                    onChange={(e) =>
                      setInput((prev) => ({
                        ...prev,
                        areaM2: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-[#00B6CE] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-400">
                    <span>8 m²</span>
                    <span>40 m²</span>
                    <span>80 m²</span>
                  </div>
                </div>

                {/* Ceiling Height Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <label
                      htmlFor="calc-height"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#071A29]"
                    >
                      <Ruler className="w-4 h-4 text-[#00B6CE] rotate-90" />
                      <span>Altura aproximada del techo</span>
                    </label>
                    <span className="font-mono text-base font-bold text-[#00B6CE] tabular-nums">
                      {input.ceilingHeightM.toFixed(1)} m
                    </span>
                  </div>
                  <input
                    id="calc-height"
                    type="range"
                    min={2.2}
                    max={4.5}
                    step={0.1}
                    value={input.ceilingHeightM}
                    onChange={(e) =>
                      setInput((prev) => ({
                        ...prev,
                        ceilingHeightM: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-[#00B6CE] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-400">
                    <span>2.2 m</span>
                    <span>3.3 m</span>
                    <span>4.5 m</span>
                  </div>
                </div>

                {/* People Count Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <label
                      htmlFor="calc-people"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#071A29]"
                    >
                      <Users className="w-4 h-4 text-[#00B6CE]" />
                      <span>Cantidad habitual de personas</span>
                    </label>
                    <span className="font-mono text-base font-bold text-[#00B6CE] tabular-nums">
                      {input.peopleCount}{' '}
                      {input.peopleCount === 1 ? 'persona' : 'personas'}
                    </span>
                  </div>
                  <input
                    id="calc-people"
                    type="range"
                    min={1}
                    max={15}
                    step={1}
                    value={input.peopleCount}
                    onChange={(e) =>
                      setInput((prev) => ({
                        ...prev,
                        peopleCount: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-[#00B6CE] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-400">
                    <span>1</span>
                    <span>8</span>
                    <span>15</span>
                  </div>
                </div>
              </div>

              {/* 3. Sun Exposure & Heat-Generating Equipment */}
              <div className="bg-white rounded-3xl border border-[#C5F4FA] p-6 sm:p-7 shadow-sm space-y-6">
                <div className="space-y-3">
                  <h2 className="inline-flex items-center gap-2 font-display text-lg font-bold text-[#071A29]">
                    <Sun className="w-4 h-4 text-[#00B6CE]" />
                    <span>3. Exposición solar</span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {SUN_EXPOSURE_OPTIONS.map((sun) => {
                      const active = input.sunExposure === sun.id;
                      return (
                        <button
                          key={sun.id}
                          type="button"
                          onClick={() =>
                            setInput((prev) => ({ ...prev, sunExposure: sun.id }))
                          }
                          className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                            active
                              ? 'border-[#00B6CE] bg-[#F4F8FA] ring-2 ring-[#00B6CE]/20'
                              : 'border-slate-200 bg-white hover:border-[#00B6CE]'
                          }`}
                        >
                          <span className="block font-display text-sm font-bold text-[#071A29]">
                            {sun.label}
                          </span>
                          <span className="block text-xs text-slate-600 mt-0.5">
                            {sun.detail}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <h2 className="inline-flex items-center gap-2 font-display text-lg font-bold text-[#071A29]">
                    <Flame className="w-4 h-4 text-[#00B6CE]" />
                    <span>4. Equipos que generan calor</span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {HEAT_EQUIPMENT_OPTIONS.map((eq) => {
                      const active = input.heatEquipment === eq.id;
                      return (
                        <button
                          key={eq.id}
                          type="button"
                          onClick={() =>
                            setInput((prev) => ({
                              ...prev,
                              heatEquipment: eq.id,
                            }))
                          }
                          className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                            active
                              ? 'border-[#00B6CE] bg-[#F4F8FA] ring-2 ring-[#00B6CE]/20'
                              : 'border-slate-200 bg-white hover:border-[#00B6CE]'
                          }`}
                        >
                          <span className="block font-display text-sm font-bold text-[#071A29]">
                            {eq.label}
                          </span>
                          <span className="block text-xs text-slate-600 mt-0.5">
                            {eq.detail}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sticky Dynamic Results Panel */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              <div className="experience-mesh-petrol text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#C5F4FA]/20 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#C5F4FA]">
                    Estimación orientativa
                  </span>
                  <span className="font-mono text-xs text-[#00B6CE]">
                    Metodología simplificada
                  </span>
                </div>

                <div>
                  <p className="text-xs text-slate-300 mb-1">
                    Rango comercial sugerido
                  </p>
                  <motion.p
                    key={result.recommendedBracketLabel}
                    initial={{ opacity: 0.5, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    className="font-display text-3xl sm:text-4xl font-bold text-[#C5F4FA] tabular-nums"
                  >
                    {result.recommendedBracketLabel}
                  </motion.p>
                  <p className="font-mono text-xs text-slate-300 mt-1.5 tabular-nums">
                    Cálculo base estimado: ~
                    {result.estimatedBtuRaw.toLocaleString('es-CO')} BTU/h
                  </p>
                </div>

                {/* Dynamic Capacity Bar */}
                <div className="space-y-2">
                  <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#00B6CE] to-[#C5F4FA]"
                      animate={{ width: `${gaugePercent}%` }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                  <div className="flex justify-between font-mono text-[10px] text-slate-400 tabular-nums">
                    <span>9.000</span>
                    <span>12.000</span>
                    <span>18.000</span>
                    <span>24.000</span>
                    <span>36.000+ BTU/h</span>
                  </div>
                </div>

                {/* Live Space Summary */}
                <div className="rounded-2xl bg-white/10 border border-white/15 p-4 text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {result.summaryText}
                </div>

                {/* Actions */}
                <div className="space-y-3 pt-1">
                  <button
                    type="button"
                    onClick={handleRequestAdvisory}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-bold text-[#071A29] bg-[#C5F4FA] hover:bg-[#00B6CE] hover:text-white rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Solicitar asesoría personalizada</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C5F4FA] shrink-0" />
                    <span>Enviar cálculo por WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Mandatory Technical Load Disclaimer */}
              <div className="flex items-start gap-3 rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-950">
                <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Nota importante:</strong> Esta estimación orientativa utiliza una metodología simplificada. La selección definitiva del equipo requiere una evaluación técnica de carga térmica considerando aislamiento, ventanas y condiciones reales del lugar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
