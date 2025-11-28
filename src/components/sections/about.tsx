export function About() {
  return (
    <section id="about" className="w-full py-16 sm:py-24 bg-foreground/5">
      <div className="mx-auto max-w-5xl px-4 sm:px-10">
        <div className="space-y-8 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              About Me
            </h2>
            <p className="mx-auto max-w-[700px] text-foreground/70 md:text-xl/relaxed">
              I'm a passionate full-stack developer with a knack for building beautiful, functional, and accessible web experiences.
            </p>
          </div>
          <p className="mx-auto max-w-3xl text-foreground/80 leading-relaxed">
            With several years of experience in both front-end and back-end technologies, I enjoy tackling complex challenges and turning ideas into reality. My expertise includes React, Next.js, Node.js, and a variety of database systems. I'm always eager to learn new things and collaborate with creative minds.
          </p>
        </div>
      </div>
    </section>
  );
}
