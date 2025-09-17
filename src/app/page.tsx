import Image from "next/image";

const BoardingPassPage = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-orange-500 p-4 font-sans">
      <article className="flex w-full max-w-4xl rounded-2xl bg-white shadow-xl overflow-hidden">
        <section className="relative p-6 border-r-2 border-dashed border-slate-300">
          <figure className="flex items-center justify-center h-full">
            <img src="/qr-code.svg" alt="QR code" className="h-50 w-50" />
          </figure>
          <div className="absolute -right-[11px] top-[-9px] h-5 w-5 rounded-full bg-orange-500"></div>
          <div className="absolute -right-[11px] bottom-[-9px] h-5 w-5 rounded-full bg-orange-500"></div>
        </section>

        <section className="flex flex-1 flex-col justify-between p-8">
          <header className="flex flex-col">
            <div className="flex items-center justify-between">
              <div className="text-left">
                <p className="text-sm text-slate-500">Mumbai, India</p>
                <p className="text-5xl font-extrabold text-slate-800">BOM</p>
              </div>

              <figure className="flex-shrink-0">
                <img
                  src="/airplane.svg"
                  alt="airplane icon"
                  className="h-8 w-8 text-slate-400"
                />
              </figure>

              <div className="text-right">
                <p className="text-sm text-slate-500">Amsterdam, Netherlands</p>
                <p className="text-5xl font-extrabold text-slate-800">AMS</p>
              </div>
            </div>

            <div className="mt-2 w-full border-b-2 border-dotted border-slate-300"></div>

            <div className="mt-2 flex justify-between">
              <time
                dateTime="2025-07-27T01:00"
                className="text-sm text-slate-500"
              >
                Wed, July 27th 1:00 AM
              </time>
              <time
                dateTime="2025-07-27T08:30"
                className="text-sm text-slate-500"
              >
                Thu, July 27th 8:30 AM
              </time>
            </div>
          </header>

          <footer className="mt-8">
            <dl className="flex justify-between">
              <div>
                <dt className="text-sm uppercase text-slate-500">Passenger</dt>
                <dd className="font-semibold text-slate-800">Nikita Sharma</dd>
              </div>
              <div>
                <dt className="text-sm uppercase text-slate-500">Seat</dt>
                <dd className="font-semibold text-slate-800">4A</dd>
              </div>
              <div>
                <dt className="text-sm uppercase text-slate-500">Terminal</dt>
                <dd className="font-semibold text-slate-800">D</dd>
              </div>
              <div>
                <dt className="text-sm uppercase text-slate-500">Gate</dt>
                <dd className="font-semibold text-slate-800">32</dd>
              </div>
              <div>
                <dt className="text-sm uppercase text-slate-500">Boarding</dt>
                <dd className="font-semibold text-slate-800">12:40 PM</dd>
              </div>
            </dl>
          </footer>
        </section>

        <section className="flex w-24 flex-col items-center justify-between bg-[#0A1D4A] p-4 text-white">
          <p className="text-sm font-bold uppercase tracking-wider [writing-mode:vertical-rl] [text-orientation:mixed] rotate-180">
            Boarding Pass
          </p>
          <figure className="flex items-center h-full">
            <img
              src="/jet-airways-logo.svg"
              alt="Jet Airways logo"
              className="h-30 w-24 rotate-270"
            />
          </figure>
        </section>
      </article>
    </main>
  );
};

export default BoardingPassPage;
