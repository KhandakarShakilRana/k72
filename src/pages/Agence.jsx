import React, { useRef } from "react";
import image1 from "../assets/images/image1.jpg";
import image2 from "../assets/images/CAMILLE_480X640_2.jpg"
import image3 from "../assets/images/ChantalG_480x640.jpg"
import image4 from "../assets/images/joel_480X640_3.jpg"
import image5 from "../assets/images/MEGGIE_480X640_2.jpg"
import image6 from "../assets/images/MEL_480X640.jpg"
import image7 from "../assets/images/Michele_480X640.jpg"
import image8 from "../assets/images/Olivier_480x640.jpg"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

const Agence = () => {
  const imageDivRef = useRef(null);
  const imageRef = useRef(null);
  const imageArr = [image2,image3,image4,image5,image6,image7,image8]


  gsap.registerPlugin(ScrollTrigger)
  useGSAP(function () {


    gsap.to(imageDivRef.current, {
      scrollTrigger : {
        trigger: imageDivRef.current,
        start:'top 40%',
        end: 'top -70%',
        scrub :true,
        pin: true,
        onUpdate:(elem)=>{
          let imageIndex ; 
          if(elem.progress < 1){
            imageIndex = Math.floor(elem.progress * imageArr.length);
          }else{
            imageIndex = imageArr.length - 1
          }
          imageRef.current.src = imageArr[imageIndex]
        }

      }
    });
  });
  return (
    <div>
      <div className="section1">
        <div
          ref={imageDivRef}
          className="h-[20vw] w-[15vw] overflow-hidden rounded-3xl absolute bg-red-600 top-60 left-[30vw]"
        >
          <img ref={imageRef} className="h-full w-full object-cover" src={image1} alt="" />
        </div>

        <div className="relative">
          <div className=" mt-[55vh]">
            <h1 className="text-[17vw] uppercase leading-[15vw] font-[font2] text-center">
              Soixan7e <br />
              Douze
            </h1>
          </div>
          <div className="pl-[40%] mt-20">
            <p className="text-[2vw] ">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Notre curiosité
              nourrit notre créativité. On reste humbles et on dit non aux gros
              egos, même le vôtre. Une marque est vivante. Elle a des valeurs,
              une personnalité, une histoire. Si on oublie ça, on peut faire de
              bons chiffres à court terme, mais on la tue à long terme. C’est
              pour ça qu’on s’engage à donner de la perspective, pour bâtir des
              marques influentes.
            </p>
          </div>
        </div>
      </div>
      <div className="section2 h-screen"></div>
    </div>
  );
};

export default Agence;
