import { createFileRoute, Link, notFound, useParams } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";

import { getDesignBySlug } from "@/api/designApi";

export const Route = createFileRoute("/design/$slug")({
  component: DesignPage,
});


function DesignPage() {

  const { slug } = useParams({
    from: "/design/$slug",
  });

  const [design, setDesign] = useState<any>(null);

  const [active, setActive] = useState(0);

  useEffect(() => {

    fetchDesign();

  }, []);

  const fetchDesign = async () => {

    try {

      const data = await getDesignBySlug(slug);

      setDesign(data);

    } catch (error) {

      console.log(error);
    }
  };

  if (!design) {

    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  const images = design.images || [];

  return (

    <div className="min-h-screen bg-cream text-charcoal pt-28 pb-24">

      <div className="max-w-7xl mx-auto px-6">

        <nav className="text-[11px] uppercase tracking-[0.25em] text-charcoal/60 mb-8 flex items-center gap-2 flex-wrap">

          <Link
            to="/"
            className="hover:text-terracotta transition-colors"
          >
            Home
          </Link>

          <span>/</span>

          <span className="text-charcoal">
            {design.title}
          </span>

        </nav>

        <div className="grid lg:grid-cols-5 gap-10">

          {/* Images */}

          <div className="lg:col-span-3">

            <div className="aspect-[4/3] overflow-hidden bg-sand mb-3">

              <img
                src={images[active]}
                alt={design.title}
                className="w-full h-full object-cover"
              />

            </div>

            {images.length > 1 && (

              <div className="grid grid-cols-4 gap-3">

                {images.map((src: string, i: number) => (

                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`aspect-square overflow-hidden border-2 transition-all ${
                      i === active
                        ? "border-terracotta"
                        : "border-transparent hover:border-clay"
                    }`}
                  >

                    <img
                      src={src}
                      alt=""
                      className="w-full h-full object-cover"
                    />

                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}

          <div className="lg:col-span-2">

            <p className="text-[11px] uppercase tracking-[0.3em] text-terracotta mb-3">

              {design.category}

            </p>

            <h1 className="font-display text-4xl md:text-5xl mb-5 leading-tight">

              {design.title}

            </h1>

            <p className="text-charcoal/75 leading-relaxed mb-8">

              {design.description}

            </p>

            <Link
              to="/"
              hash="contact"
              className="inline-flex px-7 py-3.5 bg-charcoal text-cream text-xs uppercase tracking-[0.22em] hover:bg-terracotta transition-colors"
            >
              Enquire about this design
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
}