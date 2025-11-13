import Image from 'next/image';

interface AuthorProfileProps {
  author: {
    name: string;
    bio: string;
    avatarUrl: string;
  };
}

export default function AuthorProfile({ author }: AuthorProfileProps) {
  return (
    <div className="mt-12 pt-8 border-t border-gray-200">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <Image
            src={author.avatarUrl}
            alt={`${author.name}'s avatar`}
            width={64}
            height={64}
            className="rounded-full"
          />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 mb-1">
            {author.name}
          </h3>
          <p className="text-gray-600 leading-relaxed">
            {author.bio}
          </p>
        </div>
      </div>
    </div>
  );
}
