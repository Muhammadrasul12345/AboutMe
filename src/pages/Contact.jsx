import React from 'react';
import Github from "../github2.png"
import Email from "../email.png"
import Phone from "../phone.png"

const Contact = () => {
    return (
        <div className="con flex justify-center items-center ">
          <div className=' w-[100%] flex justify-center h-[50vh] items-center flex-col'>
            <div className="github flex justify-center items-center gap-[20px]">
                 <img  className='w-[32px] h-[32px] rounded-[50%]'  src={Github} alt="" />
                 <a href="https://github.com/Muhammadrasul12345">Github</a>
            </div>
            <div className="email flex justify-center items-center gap-[20px]">
                 <img  className='w-[32px] h-[32px] rounded-[50%]'  src={Email} alt="" />
                <p>muhammadrasulabdumuxtorov758@gmail.com</p>
            </div>
              <div className="phone flex justify-center items-center gap-[20px]">
                 <img  className='w-[32px] h-[32px] rounded-[50%]'  src={Phone} alt="" />
                <p>+998  50-807-79-59</p>
            </div>
        </div>
        </div>
       
    );
}

export default Contact;
