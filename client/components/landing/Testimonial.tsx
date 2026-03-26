import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    quote:
      "Portifi AI transformed my outdated resume into a beautiful, functional portfolio overnight. I started getting interview calls almost immediately!",
    name: "Jane Doe",
    role: "Junior Developer",
  },
  {
    quote:
      "As a student, building a portfolio was overwhelming. Portifi AI made it so easy, and the templates are fantastic. Highly recommend!",
    name: "Alex Smith",
    role: "Computer Science Student",
  },
  {
    quote:
      "The ability to quickly update my portfolio from my resume is a game-changer. Saves so much time and keeps my online presence professional.",
    name: "Emily White",
    role: "Senior Software Engineer",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-txt">What Our Users Say</h2>
          <p className="mt-4 text-mute">
            Hear from developers and students who landed their dream jobs with
            Portifi AI.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card
              key={t.name}
              className="rounded-xl border border-bd bg-surface transition-all duration-200 ease-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <CardContent className="flex h-full flex-col p-8">
                <p className="text-center text-sm italic leading-relaxed text-mute">
                  "{t.quote}"
                </p>

                <div className="mt-8 flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {t.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <p className="mt-4 font-semibold text-txt">{t.name}</p>
                  <p className="text-sm text-mute">{t.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
