import { FC } from 'react';
import { motion } from 'framer-motion';

import SectionTitle from '@/components/ui/SectionTitle';
import SectionOpacity from '@/components/ui/SectionOpacity';

interface Props {}

const Index: FC<Props> = () => {
  return (
    <section id="about" className="border-t border-gray-1 bg-gradient-to-b py-[6vw] md:py-[4vw] z-0">
      <SectionOpacity classes='z-2'>
        
        <SectionTitle title="من نحن" classes="px-[6vw] md:px-[3vw] pt-[3vw] z-10" />
        <div className="relative self-start px-[6vw] md:px-[3vw] pb-[5vw] pt-[3vw]">
          <div className="flex space-x-[5vw] md:space-x-0 md:flex-col md:space-y-[3vw] md:items-center">
         <section
      id="about"
      style={{ minHeight: '60vh' }}
    >
  
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="max-w-3xl mx-auto"
      >
  
        <p className="mb-8 text-lg leading-relaxed">
          نحن وكالة رقمية تُقدّم حلولاً إبداعية متكاملة في التصميم، التطوير، والتسويق، 
          نؤمن بأن لكل فكرة بداية مشرقة تفتح آفاقًا جديدة.
        </p>

        <h3 className="mb-4 text-3xl font-bold">معنى اسم أنبلاج</h3>
        <p className="text-lg leading-relaxed">
          <strong>أنبلاج</strong> يعني الإشراق، انكشاف الظلام، وبداية الفجر.<br />
          هو رمز للأمل والتفاؤل والبدايات الجديدة التي تشرق مع كل يوم.
        </p>
      </motion.div>

   
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.15 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="pointer-events-none absolute inset-0 flex justify-center items-center"
      >
        </motion.div>
        </section>

            <div className="relative h-[20vw] w-[30vw] md:h-[40vw] md:max-w-[90%] md:text-center grow-[3] md:w-full basis-0 md:basis-[initial]  bg-bg-2">
              <img src="/images/aboutUs.png" alt="hands image" className="inline-block md:object-cover rounded-[0.125vw] md:rounded-[0.25vw] hover:brightness-110 transition absolute inset-0 w-full h-full" />;
            </div>
          </div>
        </div>
      </SectionOpacity>
    </section>
  );
};
export default Index;
