import Image from "next/image";

const AboutPage = () => {
  return (
    <div
      className="mt-24 px-4 pt-8 pb-16 md:px-8 lg:px-16 xl:px-32 2xl:px-64"
      style={{ maxWidth: "1700px", margin: "0 auto" }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Left column: image */}
        <div className="relative w-full h-[400px] md:h-[600px] rounded-md overflow-hidden">
          <Image
            src="/megane-photo-cropped.jpg" // TODO: replace with your image path or URL
            alt="Megane Jewelry artist"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Right column: text */}
        <div className="flex flex-col gap-6">
          <h1 className="text-2xl pb-2">About Megane Jewelry</h1>
          <p>
            Megane is a jewelry artist based in Montreal. Her work focuses on unique, often one-of-a-kind designs shaped by experimentation and creative freedom. What started as a personal search for high-quality jewelry that felt authentic to her has grown into a collection shared with others.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;