import Image from "next/image";
import Link from "next/link";

const Logo = ({
  url = "/assets/images/NAVY-STARS-2-logo.webp",
}: {
  url?: string;
}) => {
  return (
    <Link href="/" className="px-4 py-1 bg-white rounded">
      <Image
        src={url}
        alt="logo"
        width={137}
        height={24}
        priority
        className="object-fit w-auto h-auto"
      />
    </Link>
  );
};

export default Logo;
