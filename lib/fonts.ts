// 制作資料の書体見本に使うフォント。作品「ECLIPSE」と同じ書体を読み込む

import { Arimo, Audiowide, Gelasio, Goldman, Noto_Sans_JP, Orbitron } from "next/font/google";

const goldman = Goldman({
  weight: "700",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const orbitron = Orbitron({
  weight: "800",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const audiowide = Audiowide({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const arimo = Arimo({
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const gelasio = Gelasio({
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

// 書体見本に付けるクラス。キーは資料のデータで指定する名前
export const sampleFonts = {
  goldman: goldman.className,
  orbitron: orbitron.className,
  audiowide: audiowide.className,
  arimo: arimo.className,
  gelasio: gelasio.className,
  notoSansJp: notoSansJp.className,
};

// 書体見本に使えるフォントの名前
export type SampleFont = keyof typeof sampleFonts;
