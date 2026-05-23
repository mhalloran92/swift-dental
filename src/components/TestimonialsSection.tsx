import { useScrollFadeIn } from "@/hooks/use-scroll-fade-in";
import { Quote } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const testimonials = [
  {
    tag: "Teeth cleaning · First visit",
    quote: "I'd avoided the dentist for years. They were straightforward, no pressure, and had me in and out in 45 minutes.",
    name: "Sarah",
    detail: "31, Project Manager",
    featured: true,
  },
  {
    tag: "Teeth whitening · 1 session",
    quote: "Results were immediately noticeable. They walked me through exactly what to expect before starting.",
    name: "Mark",
    detail: "45, Sales Director",
    featured: false,
  },
  {
    tag: "Emergency visit · Same day",
    quote: "Cracked a tooth on a Friday afternoon. They got me in within two hours. Couldn't ask for more.",
    name: "Elena",
    detail: "38, Nurse Practitioner",
    featured: false,
  },
];

export default function TestimonialsSection() {
  const { ref, isVisible } = useScrollFadeIn();

  return (
    <section id="testimonials" className="py-24 md:py-32" ref={ref}>
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Patient Results</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Real experiences from people who committed to a structured treatment plan.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`group relative rounded-xl border border-border bg-card/90 p-6 flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10 ${isVisible ? "animate-fade-in-up" : "opacity-0"
                }`}
              style={{ animationDelay: isVisible ? `${i * 150}ms` : "0ms" }}
            >
              <Quote className="w-5 h-5 text-primary/40 mb-4" />
              {t.featured && (
                <Badge
                  variant="secondary"
                  className="mb-3 w-fit text-[11px] uppercase tracking-wide rounded-full"
                >
                  Featured story
                </Badge>
              )}
              <p className="text-xs font-medium text-primary mb-2">{t.tag}</p>
              <p className="text-sm leading-relaxed text-secondary-foreground mb-6 flex-1">
                "{t.quote}"
              </p>
              <div className="mt-auto">
                <p className="font-medium text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
