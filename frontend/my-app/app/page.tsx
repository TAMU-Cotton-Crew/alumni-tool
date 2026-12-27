export default function Home() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Hero copied from the Gateway's banner: Scoates Hall photo, white Arial
          lettering with a soft maroon glow, "Community" in place of "Connect". */}
      <section
        className="relative flex items-center justify-center bg-maroon-700 bg-cover bg-center text-white text-center px-4 py-16 min-h-[560px] sm:min-h-[680px] md:min-h-[760px]"
        style={{
          backgroundImage:
            "url('https://busercapstone.blob.core.windows.net/cotton-crew/Cotton%20Crew%20Webpage%20Images/Scoates%20Hall%20Image%20High%20Qaulitity.jpg')",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div className="hero-glow w-full max-w-5xl">
          <p className="uppercase font-light text-base sm:text-2xl tracking-[0.2em] sm:tracking-[5px]">
            Texas A&amp;M University
          </p>
          <div className="mx-auto mt-3 mb-5 sm:mt-4 sm:mb-6 h-[3px] w-24 sm:w-[120px] bg-white" />
          <p className="font-light text-lg sm:text-[32px] sm:leading-tight">
            Department of Biological and Agricultural Engineering
          </p>
          <h1 className="hero-glow-strong uppercase font-bold leading-none whitespace-nowrap mt-7 sm:mt-9 text-[clamp(28px,8.6vw,96px)]">
            BAEN Community
          </h1>
          <p className="hero-glow-strong uppercase font-light mt-2 sm:mt-3 text-[clamp(28px,5vw,52px)] tracking-[0.2em] sm:tracking-[10px]">
            Gateway
          </p>
          <div className="mx-auto mt-7 mb-6 sm:mt-9 sm:mb-8 h-1 w-40 sm:w-[220px] bg-white" />
          <p className="uppercase font-light text-sm sm:text-[28px] tracking-[0.18em] sm:tracking-[6px]">
            Connect • Discover • Grow
          </p>
        </div>
      </section>

      <section className="relative z-10 flex-1 px-4 -mt-10 pb-16">
        <div className="card w-full max-w-xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-maroon-700">
            Interested in connecting with other BAEN current or former students?
          </h2>
          <p className="page-lead mt-3 mb-8">
            Log in or create an account to network, reconnect, and stay involved.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/login" className="btn-primary sm:min-w-44">
              Log In
            </a>
            <a href="/signup" className="btn-outline sm:min-w-44">
              Create an Account
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
