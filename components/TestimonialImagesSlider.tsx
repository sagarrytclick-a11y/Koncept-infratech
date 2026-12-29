import Image from "next/image";
import Marquee from "react-fast-marquee";

const TESTIMONIAL_IMAGES = [
  "https://i.pinimg.com/736x/64/e2/16/64e216a52611521373d5a3ca713c2896.jpg",
  "https://i.pinimg.com/736x/73/36/bd/7336bdb26969eaa58a9d5832643066cb.jpg",
  "https://i.pinimg.com/1200x/fe/92/21/fe9221e2792c6cb281bb5fdbcd1e0315.jpg",
  "https://i.pinimg.com/736x/9d/77/e0/9d77e07c0a5325b47480250e7a9b5c3d.jpg",
  "https://i.pinimg.com/736x/a7/70/7f/a7707fbf2edc4f243266eb19e588afb6.jpg",
  "https://i.pinimg.com/736x/34/9c/b6/349cb6d951f94a9ff341b529f87dc2c2.jpg",
  "https://i.pinimg.com/736x/b1/c5/20/b1c52068762e988a05e0217a615c3c5c.jpg",
  "https://i.pinimg.com/236x/b8/08/24/b80824e7a3137c9f4e1766066ae69c82.jpg",
  "https://i.pinimg.com/736x/3b/c0/e7/3bc0e7540de5f4d9d37196331282dc99.jpg",
];

export function TestimonialImagesSlider() {
  return (
    <section className="w-full bg-white py-10 overflow-hidden">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <Marquee gradient={false} speed={40} pauseOnHover>
          {TESTIMONIAL_IMAGES.map((src, index) => (
            <div key={index} className="mx-3 relative h-[250px] w-[350px] overflow-hidden rounded-[20px]">
              <Image
                src={src}
                alt={`Testimonial Project ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 350px"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
