import Image from 'next/image';

const TopLeftImg = () => {
  return (
    <div className="pointer-events-none absolute left-0 top-0 mix-blend-color-dodge z-10 w-[200px] xl:w-[400px] opacity-50">
      <Image
        src="/top-left-img.png"
        width={400}
        height={400}
        sizes="(max-width: 1200px) 200px, 400px"
        quality={65}
        alt=""
        priority
        fetchPriority="high"
      />
    </div>
  );
};

export default TopLeftImg;
