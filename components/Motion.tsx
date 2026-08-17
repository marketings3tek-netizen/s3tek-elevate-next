'use client';
import {motion} from 'framer-motion';
export function Fade({children,delay=0,className=''}:{children:React.ReactNode;delay?:number;className?:string}){return <motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.75,delay,ease:[.16,1,.3,1]}}>{children}</motion.div>}
export function Magnetic({children}:{children:React.ReactNode}){return <motion.div whileHover={{y:-3}} transition={{duration:.3}}>{children}</motion.div>}
