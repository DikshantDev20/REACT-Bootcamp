'use client'

import Lottie from "lottie-react";
import pagenotfoundTwelve from "../../../public/lotties-files/page-not-found-12.json"

const PageNotFound12 = ({className}: {className?: string}) =>{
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
       animationData={pagenotfoundTwelve}
        loop
            className="h-full w-full min-h-full object-contain object-right"
       />

      </div>
    </div>

        </section>
        </>
    )
}

export default PageNotFound12;