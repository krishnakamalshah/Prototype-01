import Image from "next/image";

type AboutDoctorProps = {
  doctor: {
    name: string;
    qualification: string;
    experience: string;
    image: string;
    bio: string;
  };
  title: string;
};

export default function AboutDoctor({ doctor, title }: AboutDoctorProps) {
  return (
    <section id="about" className="py-14 md:py-20">
      <div className="container-main">
        <h2 className="section-title">{title}</h2>

        <div className="mt-8 grid gap-8 md:grid-cols-2 md:items-center">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <Image src={doctor.image} alt={doctor.name} width={900} height={1100} className="h-auto w-full object-cover" />
          </div>

          <article className="card">
            <h3 className="text-2xl font-semibold text-slate-900">{doctor.name}</h3>
            <p className="mt-2 text-sm text-slate-600">{doctor.qualification}</p>
            <p className="mt-1 text-sm text-teal-600">{doctor.experience}+ years of experience</p>
            <p className="mt-4 leading-7 text-slate-700">{doctor.bio}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

