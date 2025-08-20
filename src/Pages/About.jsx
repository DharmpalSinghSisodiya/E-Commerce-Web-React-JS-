import React from "react";
import Title from "../components'/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components'/NewsletterBox";

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          className="w-full md:max-w-[450px]"
          src={assets.about_img}
          alt=""
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem
            assumenda sint vel laboriosam veritatis atque a. Inventore quibusdam
            sunt similique rem libero quidem, mollitia illo dolores, perferendis
            ipsam necessitatibus possimus? Lorem ipsum dolor sit.
          </p>
          <p>
            tempora sit mollitia fugit, voluptate id nemo, esse doloribus
            consectetur quaerat quisquam error harum excepturi dolorum quas
            accusamus porro ducimus. Pariatur in aut ullam exercitationem,
            blanditiis placeat? Lorem, ipsum. Lorem ipsum dolor sit.
          </p>
          <b className="text-gray-800">Our Mission</b>
          <p>
            laborum explicabo iusto accusamus possimus vel quos inventore
            repellendus illo laudantium cupiditate quis tenetur, qui aspernatur
            iste! Fuga minus pariatur voluptas, aspernatur neque harum ipsam
            recusandae.
          </p>
        </div>
      </div>

      <div className="text-xl py-4">
        <Title text1={"WHY"} text2={"CHOOSE US"} />
      </div>

      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurance:</b>
          <p className="text-gray-600">
            architecto voluptate vero suscipit accusantium error inventore, iste
            doloribus deserunt placeat qui molestiae ex culpa tempore.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience:</b>
          <p className="text-gray-600">
            Rem eos veritatis, cum non reprehenderit odio quia optio, eum
            temporibus quod, nostrum repellat corrupti.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Exceptional Customer Service:</b>
          <p className="text-gray-600">
            laboriosam quaerat velit deleniti tenetur eius, quas quae delectus
            nam nesciunt sint sapiente eum earum!
          </p>
        </div>
      </div>

      <NewsletterBox />
    </div>
  );
};

export default About;
