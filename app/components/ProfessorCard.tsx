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
  <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden max-w-2xl mx-auto">
    {/* Header */}
    <div className="bg-gradient-to-r from-[#002147] to-[#0057b7] px-6 py-4">
      <h3 className="text-lg sm:text-xl font-semibold text-white text-center">
        Event Coordinator
      </h3>
    </div>

    {/* Content */}
    <div className="p-6">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
        {/* Professor Photo */}
        <div className="flex-shrink-0">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32">
            <Image
              src={photoUrl}
              alt={name}
              fill
              className="rounded-full border-4 border-gray-200 object-cover"
              sizes="(max-width: 640px) 96px, (max-width: 1024px) 112px, 128px"
            />
          </div>
        </div>

        {/* Professor Details */}
        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-xl sm:text-2xl font-bold text-[#002147] mb-2 leading-tight">
            {name}
          </h2>
          <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
            {department}
          </p>

          {/* Contact Links */}
          <div className="flex flex-wrap justify-center sm:justify-start gap-3">
            {email && (
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-[#0057b7] hover:text-[#003580] border border-[#0057b7] hover:border-[#003580] rounded-lg transition-all duration-300 hover:shadow-md"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email
              </a>
            )}
            
            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-[#0077b5] hover:text-[#005885] border border-[#0077b5] hover:border-[#005885] rounded-lg transition-all duration-300 hover:shadow-md"
              >
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
            )}
            
            {twitter && (
              <a
                href={twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-[#1da1f2] hover:text-[#1a91da] border border-[#1da1f2] hover:border-[#1a91da] rounded-lg transition-all duration-300 hover:shadow-md"
              >
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
                Twitter
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <p className="text-xs sm:text-sm text-gray-500 text-center">
          For any queries related to the World Tourism Day event, please contact the coordinator above.
        </p>
      </div>
    </div>
  </div>
);

export default ProfessorCard;