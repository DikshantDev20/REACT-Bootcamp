// 'use client'

// import { Input } from "@/components/ui/input";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { useEffect, useState } from "react";
// import { toast } from "sonner";

// export default function Home() {

//   const [numberValue , setNumberValue] = useState(12);
//   const [typeValue, setTypeValue] = useState('Linear');
//   const [gradients, setGradients] = useState<{ gradient: string; css: string; tailwind: string }[]>([]);
//   const [previewGradient, setPreviewGradient] = useState<string | null>(null);
//   // function for create hex color code 
//   const getHexColorCode = () =>{
//     const rgb = 255*255*255;
//     // console.log(`------ RGB ---------`,rgb);
//     const random = Math.random() * rgb;
//     // console.log(`------- RANDOM --------`,random);
//     const int = Math.floor(random);
//     // console.log(`------- INT --------`,int);
//     const hexCode = int.toString(16);
//     // console.log(`------- HEX CODE --------`, hexCode);
//     const colorHex = hexCode.padStart(6, '0');
//     // console.log(`------- COLOR HEX -------`, colorHex)
//     return `#${colorHex}` 
//   }

//   const generateGradient = () =>{
//     const colors = [];

//     for(let i=0; i<numberValue; i++)
//     {
//       // console.log("Gradient")
//       const color1 = getHexColorCode();
//       const color2 = getHexColorCode();
//       const degree =  Math.floor(Math.random() * 360)
//       const degreeString = `${degree}deg`      
//         colors.push({
//           gradient: `linear-gradient(${degreeString}, ${color1}, ${color2})`,
//           css: `background: linear-gradient(${degreeString}, ${color1}, ${color2});`,
//           tailwind: `bg-[linear-gradient(${degreeString},${color1},${color2})]`,
//         });
//     }

//     setGradients(colors);
//   }

//   useEffect(()=>{
//     generateGradient()
//   },
//   [numberValue])
//   return (

//    <>
//    <section
//       className="min-h-screen w-full py-10 transition-[background] duration-300"
//       style={previewGradient ? { background: previewGradient } : { background: 'white' }}
//     >
//     <div className="w-9/12 mx-auto space-y-8">
//       <div className="flex items-center justify-between border broder-blue-400 p-4 rounded-md bg-white">
//         {/* left side  */}
//         <div className="flex-1">
//           🎨 GRADIENT GENERATOR 
//         </div>
//         {/* right side  */}
//         <div className="flex items-center gap-4">
//          {/* input field  */}
//          <div>
//         <Input
//         value={numberValue}
//         onChange={(e)=>{setNumberValue(Number(e.target.value))}}
//         placeholder="12"
//         className="w-12 border border-neutral-600 bg-neutral-200 text-black hover:focus:ring-3 hover:focus:ring-neutral-600 focus:ring-3 focus:ring-neutral-600 focus:outline-none"
//         />
//          </div>
//          {/* select field  */}
//          <div>
//           <Select 
//           value={typeValue}
//             onValueChange={(value)=>{setTypeValue(value)}}
//           >
//             <SelectTrigger>
//               <SelectValue placeholder="Linear" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="Linear">Linear</SelectItem>
//               <SelectItem value="Radial">Radial</SelectItem>
//             </SelectContent>
//           </Select>
//          </div>
//          {/* button  */}
//          <div className="bg-sky-700 text-white flex items-center justify-center px-4 py-2 rounded-md cursor-pointer hover:translate-y-[-2px] hover:shadow-lg transition-all duration-300"
//          onClick={generateGradient}
//          >
//           BUTTON
//          </div>
//         </div>
//       </div>

// <div className="grid grid-cols-4 gap-4">
// {
//   gradients.map((item, index)=>(
//     <div
//       key={index}
//       className="h-[180px] w-full rounded-xl relative overflow-hidden"
//       style={{ background: item.gradient }}
//     >
//       <div className="absolute bottom-3 right-3 flex flex-col gap-1.5">
//         <button
//           type="button"
//           onClick={() => {
//             navigator.clipboard.writeText(item.css);
//             toast.success('Vanilla CSS copied to clipboard');
//           }}
//           className="bg-black/70 text-white rounded px-2 py-1.5 text-xs cursor-pointer hover:bg-black/90 transition-colors"
//         >
//           Copy CSS
//         </button>
//         <button
//           type="button"
//           onClick={() => {
//             navigator.clipboard.writeText(item.tailwind);
//             toast.success('Tailwind CSS copied to clipboard');
//           }}
//           className="bg-black/70 text-white rounded px-2 py-1.5 text-xs cursor-pointer hover:bg-black/90 transition-colors"
//         >
//           Copy Tailwind
//         </button>
//         <button
//           type="button"
//           onClick={() => {
//             setPreviewGradient(item.gradient);
//             toast.success('Preview applied to section');
//           }}
//           className="bg-sky-600 text-white rounded px-2 py-1.5 text-xs cursor-pointer hover:bg-sky-700 transition-colors"
//         >
//           Preview
//         </button>
//       </div>
//     </div>
//   ))
// }
// </div>
//     </div>
//    </section>
//    </>
//   );
// }


'use client'

import BgGradientLayout from "@/components/bg-gradient/bg-gradient-layout";
import ButtonGradientLayout from "@/components/button-gradient/button-gradient-layout";
import TextGradientLayout from "@/components/text-gradient/text-gradient-layout";

const Home = () =>{
  return(
    <>
    {/* <BgGradientLayout/> */}
      {/* <ButtonGradientLayout/> */}
  {/*<TextGradientLayout/> */}
    </>
  )
}


export default Home;
