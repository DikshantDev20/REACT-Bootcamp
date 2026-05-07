'use client'

import Lottie from "lottie-react";
import pagenotfoundSeventeen from "../../../public/lotties-files/page-not-found-17.json"

const PageNotFound17 = ({className}: {className?: string}) =>{
    return(
        <>
        <section>
        <div className="w-screen min-h-dvh flex items-center justify-center p-4">
      <div className={`bg-white rounded-2xl p-4 ${className}
                      w-full
                      sm:w-[90%]
                      md:w-[80%]
                      lg:w-[50%]
                      xl:w-[40%]
                      2xl:w-[30%]`}>

       <Lottie
       animationData={pagenotfoundSeventeen}
        loop
            className="h-full w-full min-h-full object-contain object-right"
       />

      </div>
    </div>

        </section>
        </>
    )
}

export default PageNotFound17;