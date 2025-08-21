import { PrimaryButton } from "@/components/universal/buttons/PrimaryButton";
import Image from "next/image";

export default function HomePage() {
  // Replace these src values with your actual wireframe image references
  const wireframes = [
    { src: "/departments-wireframe.png", alt: "Wireframe 1" },
    { src: "/employees-wireframe.png", alt: "Wireframe 2" },
    { src: "/departmentview-wireframe.png", alt: "Wireframe 3" },
    { src: "/departmentedit-wireframe.png", alt: "Wireframe 4" },
  ];

  const usabilityTests = [
    {
      title:
        "Als medewerker inloggen en een skill aan je skillset toevoegen",
      outcome: "Flawless heeft het direct gevonden zonder moeite",
    },
    {
      title: "Als medewerker jezelf aan een werkplek koppelen",
      outcome: "ook ineens direct gevonden",
    },
    {
      title:
        "Als admin een werkplek toevoegen aan een afdeling",
      outcome:
        "met gemak alleen de highlight kleuren waren niet zo zichtbaar",
    },
    {
      title:
        "De medewerker bekijken die je juist hebt gebruikt om jezelf te assignen en dan naar zijn desk te gaan",
      outcome:
        "heeft het ook direct gevonden en kon direct de knop vinden om naar de juiste department en naar de juiste desk te gaan",
    },
  ];

  return (
    <section className="min-h-screen w-screen flex flex-col items-center py-12">
      <div className="mx-auto max-w-4xl text-center">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <div className="h-24 w-24 rounded-3xl bg-white p-4 shadow-lg">
            <Image
              src="/logo-transparent.png"
              alt="DeskManager3000 Logo"
              width={64}
              height={64}
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="mb-6 text-6xl leading-tight font-bold md:text-7xl">
          Desk<span className="text-indigo-600">Manager</span>3000
        </h1>

        {/* CTA Buttons */}
        <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <PrimaryButton name="Get Started" href="/login" color="indigo" />
        </div>

        {/* Wireframes gallery */}
        <section className="mb-8">
          <h2 className="mb-4 text-left text-xl font-semibold">
            Wireframes
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {wireframes.map((wf, i) => (
              <div
                key={i}
                className="rounded-lg bg-white p-3 shadow-sm"
                aria-label={`Wireframe ${i + 1}`}
              >
                <div className="relative h-64 w-full overflow-hidden rounded">
                  <Image
                    src={wf.src}
                    alt={wf.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Space for some tekst underneath the wireframes */}
          <div className="mt-6">
            <p className="text-left text-sm text-gray-600">
              {/* Replace this paragraph with your own tekst */}
              Plaats hier een korte toelichting bij de wireframes — bijvoorbeeld
              wat ze tonen en welke flows je wilt testen.
            </p>
          </div>
        </section>

        {/* Usability tests */}
        <section className="mb-12 text-left">
          <h2 className="mb-4 text-xl font-semibold">Usability tests</h2>

          <div className="space-y-4">
            {usabilityTests.map((t, i) => (
              <div
                key={i}
                className="rounded-md border border-gray-200 bg-white p-4 shadow-sm"
              >
                <div className="mb-1 text-sm font-medium text-gray-800">
                  {t.title}
                </div>
                <div className="text-sm text-gray-600">{t.outcome}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}