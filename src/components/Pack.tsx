import type { Product } from '../data/products';
export function Pack({ kind, color, back = false }: Pick<Product, 'kind' | 'color'> & { back?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 120 144" className="h-full w-full">
    <ellipse cx="60" cy="132" rx="36" ry="6" fill="#15382f" opacity=".10" />
    {kind === 'tube' ? <>
      <path d="M34 21h52l-8 90H42Z" fill="white" stroke="#adc7bc" />
      <path d="M37 58h46l-4 42H41Z" fill={color} />
      <path d="M34 21h52v5H34z" fill="#dce9e4" />
      <rect x="42" y="110" width="36" height="17" rx="3" fill="#d2e2da" stroke="#adc7bc" />
    </> : kind === 'box' ? <>
      <path d="m85 28 13-8v98l-13 8z" fill={color} />
      <path d="m30 28 13-8h55l-13 8z" fill="#d2e2da" />
      <rect x="30" y="28" width="55" height="98" fill="white" stroke="#adc7bc" />
      <path d="M30 57h55v45H30z" fill={color} />
    </> : <>
      <rect x="31" y="42" width="58" height="86" rx="13" fill="white" stroke="#adc7bc" />
      <path d="M31 60h58v47H31z" fill={color} />
      <rect x="45" y="31" width="30" height="14" rx="3" fill="#c4d8cd" />
      <path d="M56 31V21h24" fill="none" stroke="#96b6a7" strokeWidth="7" strokeLinecap="round" />
    </>}
    <path d={back ? 'M48 72h24m-24 7h18m-18 7h24m-24 7h14' : 'M48 81c0-9 11-12 19-13-1 9-4 17-12 17m-7 3 11-12M48 94h23'} fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" />
  </svg>;
}
export function HeroArt() {
  return <div aria-hidden="true" className="relative isolate min-h-48 overflow-hidden rounded-xl bg-studio md:min-h-80">
    <svg viewBox="0 0 500 320" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <path d="M118 254V143a132 132 0 0 1 264 0v111Z" fill="#f1f7f1" />
      <path d="M134 254V143a116 116 0 0 1 232 0v111Z" fill="none" stroke="#c7ddcf" />
      <path d="M0 253h500v67H0z" fill="#c8dfd2" />
      <ellipse cx="253" cy="254" rx="102" ry="15" fill="#b8d4c6" />
      <path d="M151 240h204v13c0 8-46 15-102 15s-102-7-102-15z" fill="#e6f1e9" />
      <ellipse cx="253" cy="240" rx="102" ry="14" fill="#f3f8f4" />
    </svg>
    <div className="absolute bottom-[22%] left-[22%] h-[55%] w-[31%] -rotate-6"><Pack kind="box" color="#517867" /></div>
    <div className="absolute bottom-[20%] left-[48%] h-[65%] w-[33%] rotate-6"><Pack kind="bottle" color="#397460" /></div>
    <div className="absolute bottom-[16%] left-[37%] h-[43%] w-[28%] -rotate-12"><Pack kind="tube" color="#6b9281" /></div>
  </div>;
}
