import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Edit3,
  MessageCircle,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { OfficialLogo } from '../components/OfficialLogo';
import { PageMeta } from '../components/PageMeta';
import { ResilientImage } from '../components/ResilientImage';
import { useRefrijhon } from '../context/RefrijhonContext';
import {
  CARE_TIPS,
  HERO_LIFESTYLE_IMAGE,
  WHY_CHOOSE_ITEMS,
} from '../data/refrijhonData';
import { FAQItem } from '../types/refrijhon';
import {
  buildGeneralConsultationMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

export function AboutPage() {
  const { config, faqs, updateFaqs, resetFaqs } = useRefrijhon();
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);
  const [isEditingFaqs, setIsEditingFaqs] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappDigits,
    buildGeneralConsultationMessage()
  );

  const handleFaqChange = (
    id: string,
    field: 'question' | 'answer',
    value: string
  ) => {
    updateFaqs(
      faqs.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleAddFaq = () => {
    if (!newQuestion.trim() || !newAnswer.trim()) return;
    const item: FAQItem = {
      id: `faq-${Date.now()}`,
      question: newQuestion.trim(),
      answer: newAnswer.trim(),
    };
    updateFaqs([...faqs, item]);
    setNewQuestion('');
    setNewAnswer('');
    setOpenFaqId(item.id);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <>
      <PageMeta
        title="Nosotros – REFRIJHON | Su mejor elección"
        description="Conoce la identidad de REFRIJHON, nuestro compromiso con el confort, recomendaciones prácticas para el cuidado de tu minisplit y preguntas frecuentes."
      />

      {/* Editorial Narrative Hero (Distinct from Home & Services) */}
      <section className="experience-mesh-glacier py-14 lg:py-22 border-b border-[#C5F4FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-[3px] w-8 bg-[#C51B20] rounded-full" />
                <p className="text-xs sm:text-sm font-bold text-[#00B6CE]">
                  Identidad REFRIJHON
                </p>
              </div>

              <h1
                className="font-display font-bold tracking-tight text-[#071A29] leading-[1.06]"
                style={{
                  fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)',
                  textWrap: 'balance',
                }}
              >
                Tu comodidad diaria merece una atención{' '}
                <span className="text-[#00B6CE]">clara y confiable.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
                <strong>REFRIJHON</strong> nace en el sector de{' '}
                <strong>{config.sector.toLowerCase()}</strong> con un enfoque claro en{' '}
                <strong>{config.specialty.toLowerCase()}</strong>. Trabajamos bajo una convicción sencilla: escuchar primero la necesidad del cliente, orientarlo con honestidad y cuidar el ambiente de sus espacios.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Creemos que la confianza se construye desde el primer mensaje. Por eso combinamos atención humana directa con herramientas digitales pensadas para que entiendas mejor qué requiere tu aire acondicionado.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/solicitar-servicio"
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-bold text-white bg-[#071A29] hover:bg-[#00B6CE] rounded-xl transition-colors"
                >
                  <span>Solicitar servicio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-bold text-[#071A29] bg-white hover:bg-[#F4F8FA] border border-[#00B6CE]/45 rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#00B6CE]" />
                  <span>Conversar por WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Identity & Illustrative Living Showcase */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl bg-[#071A29] text-white p-6 sm:p-7 shadow-xl border border-[#C5F4FA]/20 flex items-center gap-5">
                <OfficialLogo size="xl" showWordmark={false} darkSurface />
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#00B6CE]">
                    Marca oficial
                  </p>
                  <h2 className="font-display text-2xl font-bold">
                    {config.companyName}
                  </h2>
                  <p className="text-sm font-semibold text-[#C5F4FA]">
                    “{config.slogan}”
                  </p>
                  <p className="text-xs text-slate-300 pt-1">
                    {config.sector} · {config.specialty}
                  </p>
                </div>
              </div>

              <div className="rounded-3xl overflow-hidden border border-[#C5F4FA] bg-white shadow-md">
                <div className="aspect-[16/9] overflow-hidden bg-[#071A29]">
                  <ResilientImage
                    src={HERO_LIFESTYLE_IMAGE.src}
                    alt={HERO_LIFESTYLE_IMAGE.alt}
                    fallbackLabel="Espacios frescos y confortables"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="px-5 py-3 text-xs text-slate-500">
                  Fotografía ilustrativa de un espacio interior climatizado con equipo minisplit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Petrol Pillars */}
      <section className="experience-mesh-petrol text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs sm:text-sm font-semibold text-[#C5F4FA] mb-2">
              Nuestro enfoque de atención
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Lo que cuidamos en cada servicio
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-6 space-y-2.5"
              >
                <span className="font-mono text-xs font-bold text-[#00B6CE]">
                  {item.number}.
                </span>
                <h3 className="font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Care Tips & Editable FAQs */}
      <section className="experience-mesh-ice py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="max-w-2xl mb-8">
              <p className="text-xs sm:text-sm font-semibold text-[#00B6CE] mb-2">
                Consejos de cuidado
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071A29]">
                Hábitos sencillos para conservar tu aire acondicionado
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {CARE_TIPS.map((tip) => (
                <article
                  key={tip.number}
                  className="bg-white rounded-2xl border border-[#C5F4FA] p-5 shadow-sm"
                >
                  <p className="text-xs text-[#00B6CE] font-mono font-semibold mb-2">
                    {tip.number} · {tip.frequency}
                  </p>
                  <h3 className="font-display text-base font-bold text-[#071A29] mb-1.5">
                    {tip.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {tip.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-[#C5F4FA] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs sm:text-sm font-semibold text-[#00B6CE]">
                Preguntas frecuentes
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071A29]">
                Respuestas rápidas
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Información útil para orientarte antes de contactarnos. Estas respuestas también pueden editarse directamente desde aquí.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {!isEditingFaqs ? (
                  <button
                    type="button"
                    onClick={() => setIsEditingFaqs(true)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold text-[#071A29] bg-white border border-[#C5F4FA] hover:border-[#00B6CE] rounded-xl cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4 text-[#00B6CE]" />
                    <span>Editar respuestas</span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditingFaqs(false);
                        setSavedNotice(true);
                        setTimeout(() => setSavedNotice(false), 2000);
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[#00B6CE] hover:bg-[#071A29] rounded-xl cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      <span>Guardar</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        resetFaqs();
                        setIsEditingFaqs(false);
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-slate-600 hover:text-[#071A29] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Restaurar</span>
                    </button>
                  </>
                )}
              </div>

              {savedNotice && (
                <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                  <Check className="w-4 h-4" />
                  <span>Preguntas frecuentes actualizadas.</span>
                </p>
              )}
            </div>

            <div className="lg:col-span-8 space-y-3">
              {!isEditingFaqs ? (
                faqs.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl border border-[#C5F4FA] overflow-hidden shadow-sm"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 hover:bg-[#F4F8FA] transition-colors cursor-pointer"
                      >
                        <span className="font-display text-sm sm:text-base font-bold text-[#071A29]">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#00B6CE] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="space-y-4">
                  {faqs.map((item, idx) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl border border-[#00B6CE] p-5 space-y-2.5"
                    >
                      <p className="text-xs font-mono text-[#00B6CE]">
                        Pregunta 0{idx + 1}
                      </p>
                      <input
                        type="text"
                        value={item.question}
                        onChange={(e) =>
                          handleFaqChange(item.id, 'question', e.target.value)
                        }
                        className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold text-[#071A29]"
                      />
                      <textarea
                        rows={3}
                        value={item.answer}
                        onChange={(e) =>
                          handleFaqChange(item.id, 'answer', e.target.value)
                        }
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-700"
                      />
                    </div>
                  ))}

                  <div className="bg-white rounded-2xl border border-dashed border-[#00B6CE] p-5 space-y-3">
                    <p className="text-sm font-bold text-[#071A29]">
                      Agregar nueva pregunta
                    </p>
                    <input
                      type="text"
                      placeholder="Pregunta..."
                      value={newQuestion}
                      onChange={(e) => setNewQuestion(e.target.value)}
                      className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                    <textarea
                      rows={2}
                      placeholder="Respuesta..."
                      value={newAnswer}
                      onChange={(e) => setNewAnswer(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                    <button
                      type="button"
                      onClick={handleAddFaq}
                      disabled={!newQuestion.trim() || !newAnswer.trim()}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[#071A29] hover:bg-[#00B6CE] disabled:opacity-40 rounded-xl cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Agregar</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
