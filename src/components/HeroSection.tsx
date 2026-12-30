import { motion } from "framer-motion";
import { TrendingUp, Percent, Send, Sparkles, Search, ArrowRight } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import avatarYuriy from "@/assets/avatars/yuriy.png";
import avatarAnna from "@/assets/avatars/anna.png";
import avatarPolina from "@/assets/avatars/polina.jpg";
import heroBg from "@/assets/hero-bg.jpg";
import { cn } from "@/lib/utils";

const stats = [
  { value: "92.3%", label: "Возврат вложенных средств", icon: TrendingUp },
  { value: "72%", label: "Возврат чистой прибыли", icon: Percent },
];

const managers = [
  {
    name: "Юрий Журавлев",
    role: "Финансовый аналитик",
    avatar: avatarYuriy,
    max: "https://max.ru/u/f9LHodD0cOJ7NP7g5s7IaIhMW8_Q2spjo8xPtNnPMDH_JXo-_l2bAUvE_cw",
    tg: "https://t.me/yuriy_finance",
    tgHandle: "@yuriy_finance",
  },
  {
    name: "Анна Крылова",
    role: "Ведущий специалист по chargeback",
    avatar: avatarAnna,
    max: "",
    tg: "https://t.me/Annak005",
    tgHandle: "@Annak005",
  },
  {
    name: "Полина Тарасова",
    role: "Специалист по работе с банками",
    avatar: avatarPolina,
    max: "",
    tg: "https://t.me/pol008t",
    tgHandle: "@pol008t",
  },
];

managers.sort((a, b) => ["Юрий Журавлев", "Анна Крылова", "Полина Тарасова"].indexOf(a.name) - ["Юрий Журавлев", "Анна Крылова", "Полина Тарасова"].indexOf(b.name));

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-primary">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-border" />

      <div className="container relative z-10 py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-px w-12 bg-primary-foreground/30" />
            <span className="text-primary-foreground/70 font-body text-sm tracking-[0.2em] uppercase">
              Chargeback
            </span>
            <div className="h-px w-12 bg-primary-foreground/30" />
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-primary-foreground">
            Chargeback —
            <br />
            <span className="text-primary-foreground">Ваш законный инструмент</span>
            <br />
            возврата средств
          </h1>

          <p className="text-primary-foreground/70 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed font-body">
            Chargeback — это официальная банковская процедура, позволяющая оспорить 
            ранее совершённый платёж и вернуть деньги, если услуга не была оказана, 
            товар не получен или условия сделки были нарушены.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-cta text-cta-foreground font-body font-semibold rounded-md hover:opacity-90 transition-all shadow-lg shadow-cta/30 hover:shadow-cta/50 hover:-translate-y-0.5"
                >
                  <Sparkles className="w-4 h-4" />
                  Бесплатная консультация
                </button>
              </PopoverTrigger>
              <PopoverContent
                align="center"
                sideOffset={12}
                className="w-[min(92vw,420px)] p-0 overflow-hidden border-0 shadow-2xl rounded-2xl"
              >
                <div className="px-5 py-4 bg-gradient-to-br from-navy to-navy/80 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-[11px] uppercase tracking-[0.18em] text-white/70 font-body">
                      Специалисты онлайн
                    </span>
                  </div>
                  <div className="font-display text-lg font-bold">Выберите, кому написать</div>
                  <div className="text-xs text-white/70 font-body mt-0.5">
                    Ответим в течение нескольких минут
                  </div>
                </div>
                <div className="divide-y divide-border bg-card">
                  {managers.map((m) => (
                    <div key={m.name} className="p-4 hover:bg-muted/40 transition-colors">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="relative shrink-0">
                          <img
                            src={m.avatar}
                            alt={m.name}
                            className="w-12 h-12 rounded-full object-cover ring-2 ring-background"
                            loading="lazy"
                          />
                          <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-green-500 ring-2 ring-card" />
                        </div>
                        <div className="min-w-0 text-left">
                          <div className="font-body font-semibold text-sm text-foreground truncate">
                            {m.name}
                          </div>
                          <div className="text-[11px] text-muted-foreground truncate">{m.role}</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {m.max && (
                        <a
                          href={m.max}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-navy text-white text-xs font-semibold hover:bg-navy/90 transition-colors"
                        >
                          <span className="flex items-center justify-center w-4 h-4 rounded bg-white text-navy text-[10px] font-black leading-none">
                            M
                          </span>
                          MAX
                        </a>
                        )}
                        <a
                          href={m.tg}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                          "flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-navy/20 text-navy font-semibold hover:bg-navy/5 transition-colors",
                          m.max ? "px-3 py-2 text-xs" : "px-3 py-3.5 text-sm"
                        )}
                        >
                          <Send className="w-3.5 h-3.5" />
                          Telegram
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
            <a
              href="#services"
              className="inline-flex items-center justify-center px-8 py-4 border border-primary-foreground/20 text-primary-foreground font-body font-medium rounded-md hover:bg-primary-foreground/5 transition-colors"
            >
              Подробнее
            </a>
          </div>

          <a
            href="/status"
            className="group block max-w-xl mx-auto mb-16 p-5 md:p-6 rounded-2xl bg-primary-foreground text-primary shadow-2xl ring-4 ring-cta/40 hover:ring-cta/70 hover:-translate-y-1 transition-all"
          >
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-cta text-cta-foreground shrink-0 animate-pulse">
                <Search className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <div className="font-display text-xl md:text-2xl font-bold text-primary">
                  Уже наш клиент? Проверьте статус дела
                </div>
                <div className="text-sm text-muted-foreground font-body mt-1">
                  Введите почту и номер дела — узнайте, на каком этапе ваш возврат
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-5 py-3 rounded-md bg-cta text-cta-foreground font-body font-semibold group-hover:opacity-90 whitespace-nowrap">
                Проверить <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg mx-auto"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-4 p-4 rounded-lg bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur-sm"
            >
              <stat.icon className="w-8 h-8 text-primary-foreground/60 shrink-0" />
              <div>
                <div className="text-2xl font-display font-bold text-primary-foreground">
                  {stat.value}
                </div>
                <div className="text-sm text-primary-foreground/60 font-body">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
