import { NavLink, Link } from "react-router";
import bgHome from "../assets/pattern-grid.png";
import { getPosts } from "../componenet/CallData";
import axios from "axios";
import { useEffect, useState } from "react";
export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    getPosts().then((data) => {
      setPosts(data.posts);
      console.log(data.posts);
    });
  }, []);
  return (
    <>
      <div dir="rtl" className="pt-15">
        <div
          style={{ backgroundImage: `url(${bgHome})`, height: "auto" }}
          className=" relative"
        >
          <div className="absolute bg-radial from-[#22130b] size-90"></div>
          <div className="container  mx-auto pt-20 flex justify-center flex-col items-center w-175">
            <div className="text-white flex gap-2 items-center justify-center border-[#fb580044] border w-50 p-2 bg-[#fb58002d] rounded-3xl">
              <span className="text-[14px]">مرحباً بك في عدسة</span>
              <div className="relative size-2 flex gap-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fd8849] opacity-75"></span>
                <span className="relative inline-flex size-2 rounded-full bg-[#FB5700]"></span>
              </div>
              <span className=" inline-flex size-2  rounded-full bg-[#fd8849] opacity-75"></span>
            </div>
            <div className="text-white   text-center w-170 pt-6">
              <h1 className="text-[72px] font-extrabold">
                اكتشف <span className="text-[#ff8747]">فن</span> <br /> التصوير
                الفوتوغرافي
              </h1>
              <p className="text-[24px] text-center pt-5 text-[#808080]">
                .انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير
              </p>
            </div>

            <div className="flex gap-5 pt-15">
              <NavLink
                to="/blog"
                className=" group text-white bg-[#FB5700] p-4 px-6 rounded-4xl text-[17px] font-semibold text-center hover:-translate-y-0.5 transition-all duration-200"
              >
                <i className="fa-solid fa-arrow-left-long pe-3 group-hover:pe-4 transition-all duration-200"></i>
                استكشف مقالاتنا
              </NavLink>

              <NavLink
                to=""
                className="text-white border-gray-700 border p-4 px-6 rounded-4xl text-[17px] font-semibold text-center hover:bg-[#fb580044] hover:border-[#FB5700] hover:text-[#FB5700] transition-all duration-300"
              >
                اعرف المزيد<i className="fa-solid fa-circle-info ps-3"></i>
              </NavLink>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto py-8">
              <div
                className="glass-card p-4 hover:scale-105 transition-transform duration-300 flex flex-col justify-center items-center"
                style={{ animationDelay: "0ms" }}
              >
                <i className="fa-solid fa-newspaper text-2xl text-orange-500 mb-1" />
                <p className="text-2xl md:text-3xl font-bold gradient-text">
                  +50
                </p>
                <p className="text-neutral-500 text-sm">مقالة</p>
              </div>
              <div
                className="glass-card p-4 hover:scale-105 transition-transform duration-300 flex flex-col justify-center items-center"
                style={{ animationDelay: "100ms" }}
              >
                <i className="fa-solid fa-users text-2xl text-orange-500 mb-1" />
                <p className="text-2xl md:text-3xl font-bold gradient-text">
                  +10ألف
                </p>
                <p className="text-neutral-500 text-sm">قارئ</p>
              </div>
              <div
                className="glass-card p-4 hover:scale-105 transition-transform duration-300 flex flex-col justify-center items-center"
                style={{ animationDelay: "200ms" }}
              >
                <i className="fa-solid fa-folder-open text-2xl text-orange-500 mb-1" />
                <p className="text-2xl md:text-3xl font-bold gradient-text">
                  4
                </p>
                <p className="text-neutral-500 text-sm">تصنيفات</p>
              </div>
              <div
                className="glass-card p-4 hover:scale-105 transition-transform duration-300 flex flex-col justify-center items-center"
                style={{ animationDelay: "300ms" }}
              >
                <i className="fa-solid fa-pen-nib text-2xl text-orange-500 mb-1" />
                <p className="text-2xl md:text-3xl font-bold gradient-text">
                  6
                </p>
                <p className="text-neutral-500 text-sm">كاتب</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          {/* <div>
             <div className="text-white flex gap-2 items-center justify-center border-[#fb580044] border w-50 p-2 bg-[#fb58002d] rounded-3xl">
           <span className="text-[14px]">مرحباً بك في عدسة</span>
           <div className="relative size-2 flex gap-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fd8849] opacity-75"></span>
        <span className="relative inline-flex size-2 rounded-full bg-[#FB5700]"></span>

           </div>
           <span className=" inline-flex size-2  rounded-full bg-[#fd8849] opacity-75"></span>
       </div>
       <h2>مقالات مختارة</h2>
       <p>محتوى منتقى لبدء رحلة تعلمك</p>

        </div> */}
          <section className=" bg-[#0A0A0A] pt-20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4 mx-auto p-5 container">
              <div>
                <span className="section-label mb-4">
                  <span className="relative flex h-2 w-2 ml-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
                  </span>
                  مميز
                </span>
                <h2 className="text-[60px] font-extrabold text-white">
                  مقالات مختارة
                </h2>
                <p className="text-[#a1a1a1] text-[18px] max-w-lg">
                  محتوى منتقى لبدء رحلة تعلمك
                </p>
              </div>
              <Link
                to="/blog"
                className="group inline-flex items-center gap-2 px-5 py-2.5 bg-linear-to-r from-orange-500 to-orange-600 text-white rounded-xl font-medium transition-all duration-300 hover:-translate-y-0.5"
                data-discover="true"
              >
                عرض الكل
                <svg
                  className="w-4 h-4 group-hover:-translate-x-1 transition-transform rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </div>
            <div className=" mx-auto p-5 container">
              {posts.slice(0, 3).map((posts) => {
                return (
                  <Link
                    to={`/blog/details/${posts.id}`}
                    className="grid md:grid-cols-2 mb-6 rounded-3xl overflow-hidden bg-[#161616]  group relative  border border-[#262626] hover:border-orange-500/30 transition-all duration-500"
                  >
                    <div className="relative h-72 md:h-100 overflow-hidden">
                      <img
                        src={posts.image}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                        alt=""
                      />
                    </div>

                    <div className="p-8 flex flex-col justify-between w-full">
                      <div>
                        <div className="flex gap-3">
                          <span className="text-main-color text-[12px] font-semibold border-main-border border px-3 py-0.5 bg-[#2A190B] rounded-3xl">
                            {posts.category}
                          </span>
                          <span className="text-gray-500 font-normal text-[14px] flex justify-center items-center gap-2">
                            <i className="fa-regular fa-clock "></i>
                            <span> {posts.readTime}</span>
                          </span>
                        </div>

                        <div>
                          <h2 className="pt-2 text-white font-bold text-[30px] group-hover:text-orange-500 ">
                            {posts.title}
                          </h2>
                          <p className="pt-3 text-[16px] font-normal text-gray-color pb-10 ">
                            {posts.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-auto ">
                        <div className="flex items-center gap-3">
                          <div>
                            <img
                              src={posts.author.avatar}
                              alt=""
                              className="rounded-full size-12"
                            />
                          </div>
                          <div>
                            <p className="text-white text-[14px] font-extrabold">
                              {posts.author.name}
                            </p>
                            <p className="text-gray-500 text-[12px]">
                              {new Date(posts.date).toLocaleDateString(
                                "ar-EG",
                                {
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric",
                                },
                              )}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex p-0 m-0 items-center gap-2 text-orange-500 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                          اقرأ المقال
                          <svg
                            className="w-5 h-5 rotate-180"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="bg-[#111111]">
            <div className="mx-auto  p-20">
              <div className="flex flex-col items-center">
                <div className="text-white flex gap-2 items-center justify-center w-fit border-[#fb580044] border w-50 p-2 px-3 bg-[#fb58002d] rounded-3xl">
                  <div className="relative size-2 flex gap-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fd8849] opacity-75"></span>
                    <span className="relative inline-flex size-2 rounded-full bg-[#FB5700]"></span>
                  </div>

                  <span className=" inline-flex size-2  rounded-full bg-[#fd8849] opacity-75"></span>
                  <span className="text-[14px] text-main-color ">
                    التصنيفات
                  </span>
                </div>
                <h2 className="text-[60px] font-extrabold text-white pt-5">
                  استكشف حسب الموضوع
                </h2>
                <p className="text-gray-500 text-[18px] font-normal pt-3 ">
                  اعثر على محتوى مصمم حسب اهتماماتك
                </p>
              </div>

              <div className="grid md:grid-cols-4 grid-cols-2 gap-5 pt-15">
                <Link
                  to="/blog"
                  className="relative group before:absolute before:inset-0 border border-gray-800 rounded-3xl p-7  before:duration-500 transition-all bg-[#161616] before:bg-linear-to-br before:from-main-color before:to-light-color before:rounded-3xl before:opacity-0 hover:before:opacity-100"
                >
                  <div className="flex flex-col gap-4 relative">
                    <div className="p-4 rounded-2xl bg-[#2E1E14] border-main-border border w-fit flex items-center group-hover:bg-[#FAAD33] duration-500 ">
                      <i className="fa-solid fa-gear text-main-color text-[18px] group-hover:text-white "></i>
                    </div>
                    <h3 className="text-white font-extrabold">
                      {posts[0]?.category}
                    </h3>

                    <p className="text-gray-400 text-[13px]">3 مقالة</p>
                    <div className="absolute inset-e-10 top-5">
                      <i className="fa-solid fa-chevron-left group-hover:text-white"></i>
                    </div>
                  </div>
                </Link>

                <Link
                  to="/blog"
                  className="relative group before:absolute before:inset-0 border border-gray-800 rounded-3xl p-7  before:duration-500 transition-all bg-[#161616] before:bg-linear-to-br before:from-main-color before:to-light-color before:rounded-3xl before:opacity-0 hover:before:opacity-100"
                >
                  <div className="flex flex-col gap-4 relative">
                    <div className="p-4 rounded-2xl bg-[#2E1E14] border-main-border border w-fit flex items-center group-hover:bg-[#FAAD33] duration-500 ">
                      <i className="fa-solid fa-user text-main-color text-[18px] group-hover:text-white "></i>
                    </div>
                    <h3 className="text-white font-extrabold">
                      {posts[1]?.category}
                    </h3>

                    <p className="text-gray-400 text-[13px]">3 مقالة</p>
                    <div className="absolute inset-e-10 top-5">
                      <i className="fa-solid fa-chevron-left group-hover:text-white"></i>
                    </div>
                  </div>
                </Link>

                <Link
                  to="/blog"
                  className="relative group before:absolute before:inset-0 border border-gray-800 rounded-3xl p-7  before:duration-500 transition-all bg-[#161616] before:bg-linear-to-br before:from-main-color before:to-light-color before:rounded-3xl before:opacity-0 hover:before:opacity-100"
                >
                  <div className="flex flex-col gap-4 relative">
                    <div className="p-4 rounded-2xl bg-[#2E1E14] border-main-border border w-fit flex items-center group-hover:bg-[#FAAD33] duration-500 ">
                      <i className="fa-solid fa-mountain-sun text-main-color text-[18px] group-hover:text-white "></i>
                    </div>
                    <h3 className="text-white font-extrabold">
                      {posts[2]?.category}
                    </h3>

                    <p className="text-gray-400 text-[13px]">2 مقالة</p>
                    <div className="absolute inset-e-10 top-5">
                      <i className="fa-solid fa-chevron-left group-hover:text-white"></i>
                    </div>
                  </div>
                </Link>

                <Link
                  to="/blog"
                  className="relative group before:absolute before:inset-0 border border-gray-800 rounded-3xl p-7  before:duration-500 transition-all bg-[#161616] before:bg-linear-to-br before:from-main-color before:to-light-color before:rounded-3xl before:opacity-0 hover:before:opacity-100"
                >
                  <div className="flex flex-col gap-4 relative">
                    <div className="p-4 rounded-2xl bg-[#2E1E14] border-main-border border w-fit flex items-center group-hover:bg-[#FAAD33] duration-500 ">
                      <i className="fa-solid fa-sliders text-main-color text-[18px] group-hover:text-white "></i>
                    </div>
                    <h3 className="text-white font-extrabold">
                      {posts[4]?.category}
                    </h3>

                    <p className="text-gray-400 text-[13px]">5 مقالة</p>
                    <div className="absolute inset-e-10 top-5">
                      <i className="fa-solid fa-chevron-left group-hover:text-white"></i>
                    </div>
                  </div>
                </Link>

                <Link
                  to="/blog"
                  className="relative group before:absolute before:inset-0 border border-gray-800 rounded-3xl p-7  before:duration-500 transition-all bg-[#161616] before:bg-linear-to-br before:from-main-color before:to-light-color before:rounded-3xl before:opacity-0 hover:before:opacity-100"
                >
                  <div className="flex flex-col gap-4 relative">
                    <div className="p-4 rounded-2xl bg-[#2E1E14] border-main-border border w-fit flex items-center group-hover:bg-[#FAAD33] duration-500 ">
                      <i className="fa-solid fa-gear text-main-color text-[18px] group-hover:text-white "></i>
                    </div>
                    <h3 className="text-white font-extrabold">
                      {posts[5]?.category}
                    </h3>

                    <p className="text-gray-400 text-[13px]">3 مقالة</p>
                    <div className="absolute inset-e-10 top-5">
                      <i className="fa-solid fa-chevron-left group-hover:text-white"></i>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </section>

          <section className="bg-[#0A0A0A] mx-auto  p-20">
            <div>
              <div>
                <div className="flex justify-between">
                  <div>
                    <div className="text-white flex gap-2 items-center justify-center w-fit border-[#fb580044] border p-2 px-3 bg-[#fb58002d] rounded-3xl">
                      <div className="relative size-2 flex gap-3">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fd8849] opacity-75"></span>
                        <span className="relative inline-flex size-2 rounded-full bg-[#FB5700]"></span>
                      </div>

                      <span className=" inline-flex size-2  rounded-full bg-[#fd8849] opacity-75"></span>
                      <span className="text-[14px] text-main-color ">
                        الأحدث
                      </span>
                    </div>
                    <h2 className="text-white text-[60px] font-bold">
                      أحدث المقالات
                    </h2>

                    <p className="text-gray-500 text-[18px] font-normal">
                      محتوى جديد طازج من المطبعة
                    </p>
                  </div>

                  <Link
                    to="/blog"
                    className="text-main-color font-bold flex gap-3 items-center hover:gap-4 duration-200"
                  >
                    عرض جميع المقالات
                    <i className="fa-solid fa-arrow-left"></i>
                  </Link>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 pt-15">
                  {posts.slice(3, 6).map((posts) => {
                    return (
                      <article
                        className="group card overflow-hidden rounded-3xl"
                        style={{ animationDelay: "0ms" }}
                      >
                        <Link
                          className="block"
                         to={`/blog/details/${posts.id}`}
                          data-discover="true"
                        >
                          <div className="relative h-52 overflow-hidden">
                            <img
                              alt="أساسيات إعدادات الكاميرا: مثلث التعريض الضوئي"
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                              src={posts.image}
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="absolute top-4 right-4">
                              <span className="px-3 py-1 bg-[#0a0a0a]/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-[#333333]">
                                {posts.category}
                              </span>
                            </div>
                          </div>
                          <div className="p-6">
                            <div className="flex items-center gap-3 text-sm text-neutral-500 mb-3">
                              <span className="flex items-center gap-1">
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                  />
                                </svg>
                                {posts.readTime}
                              </span>
                              <span className="w-1 h-1 bg-neutral-600 rounded-full" />
                              <span>
                                {new Date(posts.date).toLocaleDateString(
                                  "ar-EG",
                                  {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric",
                                  },
                                )}
                              </span>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2 leading-tight">
                              {posts.title}
                            </h3>
                            <p className="text-neutral-400 mb-5 line-clamp-2 text-sm leading-relaxed">
                              {posts.excerpt}
                            </p>
                            <div className="flex items-center justify-between pt-4 border-t border-[#262626]">
                              <div className="flex items-center gap-3">
                                <img
                                  alt="داود خالد"
                                  className="w-9 h-9 rounded-full object-cover ring-2 ring-[#262626]"
                                  src={posts.author.avatar}
                                />
                                <div>
                                  <p className="text-sm font-medium text-white">
                                    {posts.author.name}
                                  </p>
                                  <p className="text-xs text-neutral-500">
                                    {posts.author.role}
                                  </p>
                                </div>
                              </div>
                              <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
                                <svg
                                  className="w-4 h-4 text-orange-500 group-hover:text-white transition-colors duration-300 rotate-180"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                  />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </Link>
                      </article>
                    );
                  })}
            
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#0A0A0A] mx-auto  p-20">
            <div className="">
              <div className="bg-[#161616] rounded-3xl border border-[#262626] p-8 md:p-12 lg:p-16 text-center w-fit mx-auto">
                <div className="w-16 h-16 bg-linear-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  اشترك في{" "}
                  <span className="gradient-text">نشرتنا الإخبارية</span>
                </h2>
                <p className="text-neutral-400 text-lg mb-8 max-w-xl mx-auto">
                  احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك
                  الإلكتروني
                </p>
                <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-6">
                  <input
                    placeholder="أدخل بريدك الإلكتروني"
                    className="flex-1 px-5 py-4 rounded-xl bg-[#0a0a0a] border border-[#262626] focus:outline-none focus:border-orange-500/50 text-white placeholder-neutral-500 transition-colors"
                    type="email"
                  />
                  <button
                    type="submit"
                    className="px-8 py-4 bg-linear-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-300"
                  >
                    اشترك الآن
                  </button>
                </form>
                <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-neutral-500">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-2 space-x-reverse">
                      <img
                        className="w-8 h-8 rounded-full border-2 border-[#161616]"
                        alt
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face"
                      />
                      <img
                        className="w-8 h-8 rounded-full border-2 border-[#161616]"
                        alt
                        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face"
                      />
                      <img
                        className="w-8 h-8 rounded-full border-2 border-[#161616]"
                        alt
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
                      />
                    </div>
                    <span>
                      انضم لـ{" "}
                      <span className="text-white font-medium">+10,000</span>{" "}
                      مصور
                    </span>
                  </div>
                  <span className="hidden sm:inline text-[#262626]">•</span>
                  <span>بدون إزعاج</span>
                  <span className="hidden sm:inline text-[#262626]">•</span>
                  <span>إلغاء الاشتراك في أي وقت</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}



