// import { useRef, useState } from "react";
// import classes from "./styles.module.scss";

// interface Props {
//   images: string[];
// }

// export const ImageCarousel = ({ images }: Props) => {
//   const ref = useRef<HTMLDivElement>(null);
//   const [active, setActive] = useState(0);

//   const onScroll = () => {
//     if (!ref.current) return;
//     const index = Math.round(
//       ref.current.scrollLeft / ref.current.clientWidth
//     );
//     setActive(index);
//   };

//   return (
//     <div className={classes.Wrapper}>
//       <div
//         ref={ref}
//         className={classes.Carousel}
//         onScroll={onScroll}
//       >
//         {images.map((src, i) => (
//           <div key={i} className={classes.Slide}>
//             <img src={src} alt="" />
//           </div>
//         ))}
//       </div>

//       <div className={classes.Indicators}>
//         {images.map((_, i) => (
//           <span
//             key={i}
//             className={i === active ? classes.Active : ""}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };


import { useRef } from "react";
import classes from "./styles.module.scss";

interface Props {
  images: string[];
}

export const ImageCarousel = ({ images }: Props) => {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div className={classes.Wrapper}>
      <div ref={ref} className={classes.Carousel}>
        {images.map((src, i) => (
          <div key={i} className={classes.Slide}>
            <img src={src} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
};
