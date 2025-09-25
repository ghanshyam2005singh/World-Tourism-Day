import Image from "next/image";

type ProfessorCardProps = {
  name?: string;
  department?: string;
  photoUrl?: string;
  twitter?: string;
  linkedin?: string;
  email?: string;
};

const ProfessorCard: React.FC<ProfessorCardProps> = ({
  name = "Prof. Dr. [Name]",
  department = "Department of Tourism, Lucknow University",
  photoUrl = "/images/professor.jpg",
  twitter = "",
  linkedin = "",
  email = "",
}) => (
  <section className="flex flex-col md:flex-row items-center gap-6 bg-white rounded shadow p-6 max-w-xl mx-auto">
    <Image
      src={photoUrl}
      alt={name}
      width={120}
      height={120}
      className="rounded-full border"
    />
    <div>
      <h2 className="text-xl font-semibold">{name}</h2>
      <p className="text-gray-700">{department}</p>
      <div className="flex gap-3 mt-2">
        {twitter && (
          <a
            href={twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1da1f2] underline"
          >
            Twitter
          </a>
        )}
        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0077b5] underline"
          >
            LinkedIn
          </a>
        )}
        {email && (
          <a
            href={`mailto:${email}`}
            className="text-[#0057b7] underline"
          >
            Email
          </a>
        )}
      </div>
    </div>
  </section>
);

export default ProfessorCard;