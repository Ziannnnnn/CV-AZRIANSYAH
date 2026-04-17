import Image from "next/image";

export function Header() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-5 p-6 bg-[#556378] text-white rounded-xl">
      <Image
        src="/images/profile.jpeg"
        alt="Foto Profil Azriansyah"
        width={120}
        height={120}
        className="w-[120px] h-[120px] rounded-full object-cover border-[3px] border-black"
      />
      <div className="text-center md:text-left">
        <h1 className="text-3xl font-bold m-0">Azriansyah</h1>
        <p className="mt-1 text-gray-300">Web Developer / Web Design</p>
      </div>
    </div>
  );
}
