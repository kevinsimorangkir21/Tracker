"use client";

import { motion } from "framer-motion";

import {
  FileText,
  Scale,
  Shield,
  Link2,
  RefreshCcw,
  Sparkles,
  Mail,
} from "lucide-react";






const TERMS = [

  {
    icon: Scale,
    title: "Use of Platform",
    desc:
      "VINS Digital Experience is created as a personal digital platform to showcase projects, articles, experiments, and creative technology development.",
  },


  {
    icon: Shield,
    title: "Intellectual Property",
    desc:
      "All designs, branding, written content, and selected creative works displayed on VINS belong to their respective owners and may not be copied without permission.",
  },


  {
    icon: Sparkles,
    title: "Projects & Content",
    desc:
      "Portfolio projects, case studies, and articles are provided for informational purposes to demonstrate skills, experience, and development progress.",
  },


  {
    icon: Link2,
    title: "External Links",
    desc:
      "VINS may contain links to external platforms such as GitHub, LinkedIn, Instagram, or third-party services. External websites follow their own policies.",
  },


  {
    icon: RefreshCcw,
    title: "Future Updates",
    desc:
      "Features, content, and services may change over time as VINS continues evolving through improvements and experiments.",
  },


];









export default function TermsPage(){



  return (

    <main
      className="
      section-space

      bg-white
      "
    >



      <div
        className="
        container-main

        max-w-5xl
        "
      >









        {/* HEADER */}


        <motion.section


          initial={{
            opacity:0,
            y:30,
          }}


          animate={{
            opacity:1,
            y:0,
          }}


          className="
          mb-20
          "
        >







          <span
            className="
            mb-6

            inline-flex


            rounded-full


            border
            border-neutral-200


            px-5
            py-2



            text-xs
            font-semibold


            tracking-[0.25em]


            text-[#C9A646]
            "
          >

            TERMS OF USE


          </span>









          <h1
            className="
            text-5xl
            md:text-7xl


            font-semibold


            tracking-[-0.06em]


            text-neutral-950
            "
          >


            Simple Rules.


            <br/>


            Clear


            <span
              className="
              text-[#C9A646]
              "
            >

              {" "}
              Terms.


            </span>




          </h1>








          <p
            className="
            mt-8


            max-w-xl


            leading-8


            text-neutral-500
            "
          >

            These Terms explain the guidelines for accessing,
            using, and interacting with the VINS Digital Experience
            platform.


          </p>







        </motion.section>













        {/* FEATURE */}



        <motion.section


          initial={{
            opacity:0,
            y:30,
          }}


          animate={{
            opacity:1,
            y:0,
          }}


          className="
          mb-14


          rounded-[32px]


          bg-neutral-950


          p-10


          text-white
          "
        >





          <FileText

            size={42}

            className="
            text-[#C9A646]
            "
          />






          <h2
            className="
            mt-8


            text-4xl


            font-semibold


            tracking-[-0.05em]
            "
          >

            Responsible Digital Experience


          </h2>






          <p
            className="
            mt-5


            max-w-2xl


            leading-8


            text-white/60
            "
          >

            VINS is designed as a creative and professional
            environment where technology, design, and information
            are presented responsibly.


          </p>





        </motion.section>












        {/* TERMS GRID */}


        <section
          className="
          grid

          gap-5

          md:grid-cols-2
          "
        >



          {TERMS.map((item,index)=>{


            const Icon = item.icon;



            return(



              <motion.article


                key={item.title}


                initial={{
                  opacity:0,
                  y:30,
                }}



                whileInView={{
                  opacity:1,
                  y:0,
                }}



                viewport={{
                  once:true,
                }}


                transition={{
                  delay:index*.08,
                }}




                className="
                rounded-[28px]


                border
                border-neutral-200



                p-7



                transition


                hover:-translate-y-1


                hover:shadow-[0_24px_60px_rgba(0,0,0,.06)]
                "
              >








                <div
                  className="
                  flex

                  h-12
                  w-12


                  items-center
                  justify-center


                  rounded-full


                  bg-black


                  text-white
                  "
                >


                  <Icon size={20}/>


                </div>








                <h3
                  className="
                  mt-8


                  text-xl


                  font-semibold
                  "
                >

                  {item.title}


                </h3>








                <p
                  className="
                  mt-4


                  text-sm


                  leading-7


                  text-neutral-500
                  "
                >

                  {item.desc}


                </p>






              </motion.article>



            );


          })}




        </section>













        {/* FOOTER NOTE */}


        <section
          className="
          mt-16


          rounded-[32px]


          border
          border-neutral-200



          p-8



          flex

          flex-col

          gap-5



          md:flex-row
          md:items-center
          md:justify-between
          "
        >





          <div>



            <h3
              className="
              text-2xl

              font-semibold
              "
            >

              Questions About Terms?


            </h3>






            <p
              className="
              mt-2

              text-sm

              text-neutral-500
              "
            >

              Reach out for questions about usage,
              content, or permissions.


            </p>



          </div>







          <a

            href="mailto:vin.simorangkir81@gmail.com"


            className="
            inline-flex


            items-center
            gap-2



            rounded-full



            bg-black


            px-6
            py-3


            text-sm


            text-white



            transition


            hover:bg-[#C9A646]
            "
          >



            <Mail size={16}/>


            Contact


          </a>





        </section>





      </div>


    </main>

  );


}