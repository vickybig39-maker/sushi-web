

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

// import "./globals.css";

// import "swiper/css";

const menuCategories = [
  {
    name: "Sushi",
    image: "menu-btn-1.png",
    dishes: [
      { name: "Maki", image: "menu-shusi-1.png" },
      { name: "Maki Salmon", image: "menu-shusi-2.png" },
      { name: "Ikura", image: "menu-shusi-3.png" },
    ],
  },
  {
    name: "Nigiri",
    image: "menu-btn-2.png",
    dishes: [
      { name: "Tako Nigiri", image: "menu-nigiri-1.png" },
      { name: "Amaebi Nigiri", image: "menu-nigiri-2.png" },
      { name: "Sake Nigiri", image: "menu-nigiri-3.png" },
    ],
  },
  {
    name: "Ramen",
    image: "menu-btn-3.png",
    dishes: [
      { name: "Soja Ramen", image: "menu-ramen-1.png" },
      { name: "Tonkotsu Ramen", image: "menu-ramen-2.png" },
      { name: "Shoyu Ramen", image: "menu-ramen-3.png" },
    ],
  },
  {
    name: "Udon",
    image: "menu-btn-4.png",
    dishes: [
      { name: "Nabemono Udon", image: "menu-udon-1.png" },
      { name: "Yaki Udon", image: "menu-udon-2.png" },
      { name: "kitsune Udon", image: "menu-udon-3.png" },
    ],
  },
  {
    name: "Others",
    image: "menu-btn-5.png",
    dishes: [
      { name: "Dumplings", image: "menu-other-1.png" },
      { name: "onigiri", image: "menu-other-2.png" },
      { name: "Sukiyaki", image: "menu-other-3.png" },
    ],
  },
];

const imagePath = (name: string) => `/assets/img/${name}`;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScroll, setShowScroll] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  const menuSwiperRef = useRef<SwiperType | null>(null);

  // SHOW AND CLOSE MOBILE MENU
  const showMenu = () => {
    setMenuOpen(true);
  };

  const hideMenu = () => {
    setMenuOpen(false);
  };

  // REMOVE MENU WHEN A NAVIGATION LINK IS CLICKED
  const linkAction = () => {
    setMenuOpen(false);
  };

  // CHANGE HEADER STYLES AND SHOW SCROLL UP
  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;

    setScrolled(scrollY >= 50);
    setShowScroll(scrollY >= 350);

    // DETERMINE THE ACTIVE SECTION
    const sections = document.querySelectorAll<HTMLElement>("section[id]");

    sections.forEach((section) => {
      const top = section.offsetTop - 50;
      const height = section.offsetHeight;
      const id = section.id;

      if (scrollY > top && scrollY <= top + height) {
        setActiveLink(id);
      }
    });
  }, []);

  useEffect(() => {
  const frameId = window.requestAnimationFrame(handleScroll);

  window.addEventListener("scroll", handleScroll, { passive: true });

  return () => {
    window.cancelAnimationFrame(frameId);
    window.removeEventListener("scroll", handleScroll);
  };
}, [handleScroll]);

  
  // SCROLL REVEAL ANIMATIONS
  useEffect(() => {
    type ScrollRevealInstance = {
      reveal: (
        target: string,
        options?: Record<string, string | number | boolean>
      ) => ScrollRevealInstance;
      destroy: () => void;
    };

    type ScrollRevealFunction = (
      options?: Record<string, string | number | boolean>
    ) => ScrollRevealInstance;

    let revealInstance: ScrollRevealInstance | undefined;
    let cancelled = false;

    const initializeReveal = async () => {
      const scrollRevealModule = await import("scrollreveal");
      if (cancelled) return;

      const ScrollReveal = scrollRevealModule.default as unknown as ScrollRevealFunction;

      const sr = ScrollReveal({
        origin: "bottom",
        distance: "60px",
        duration: 1500,
        delay: 300,
        easing: "cubic-bezier(.34, 1.56, .64, 1)",
        reset: true,
      });

      revealInstance = sr;

      // HOME
      sr.reveal(".home__title", { origin: "top" });
      sr.reveal(".home__description", { delay: 600, origin: "top" });
      sr.reveal(".home__data .button", {
        delay: 900,
        distance: 0,
        scale: 0,
        origin: "top",
      });
      sr.reveal(".home__blob", { delay: 900, distance: "100px" });
      sr.reveal(".home__images img", {
        delay: 1200,
        distance: 0,
        interval: 200,
        scale: 0,
      });
      sr.reveal(".home__data img", {
        delay: 1500,
        distance: 0,
        interval: 200,
        scale: 0,
      });
      sr.reveal(".home__text", {
        delay: 2100,
        distance: "120px",
      });

      // ABOUT
      sr.reveal(".about__data .section__title");
      sr.reveal(".about__data .section__subtitle", { delay: 600 });
      sr.reveal(".about__description", { delay: 900 });
      sr.reveal(".about__data .button", {
        delay: 1200,
        distance: 0,
        scale: 0,
      });
      sr.reveal(".about__blob", {
        delay: 1200,
        origin: "left",
      });
      sr.reveal(".about__img", {
        delay: 1500,
        origin: "right",
      });
      sr.reveal(".about__data img", {
        delay: 1800,
        distance: 0,
        interval: 200,
        scale: 0,
      });
      sr.reveal(".about__text", { delay: 2100 });

      // MENU
      sr.reveal(".menu__button", { interval: 100 });
      sr.reveal(".menu__content", { delay: 600 });
      sr.reveal(".menu__text-1", {
        delay: 900,
        origin: "top",
      });
      sr.reveal(".menu__text-2", { delay: 1200 });

      // NEW
      sr.reveal(".new__data .section__title");
      sr.reveal(".new__data .section__subtitle", { delay: 600 });
      sr.reveal(".new__description", { delay: 900 });
      sr.reveal(".new__blob", {
        delay: 900,
        origin: "right",
      });
      sr.reveal(".new__images img", {
        delay: 1200,
        distance: 0,
        interval: 200,
        scale: 0,
      });
      sr.reveal(".new__data img", {
        delay: 1500,
        distance: 0,
        interval: 200,
        scale: 0,
      });
      sr.reveal(".new__text-1", { delay: 2100 });
      sr.reveal(".new__text-2", { delay: 2400 });

      // CONTACT
      sr.reveal(".contact__data", { interval: 100 });
      sr.reveal(".contact__newsletter", { delay: 600 });
      sr.reveal(".contact__text-1", {
        delay: 1200,
        origin: "top",
      });
      sr.reveal(".contact__text-2", { delay: 1500 });

      // FOOTER
      sr.reveal(".footer__container", { distance: "20px" });
    };

    initializeReveal().catch((error) => {
      console.error("ScrollReveal initialization failed:", error);
    });

    return () => {
      cancelled = true;
      revealInstance?.destroy();
    };
  }, []);


  // CHANGE MENU CATEGORY
  const changeMenuCategory = (index: number) => {
    menuSwiperRef.current?.slideToLoop(index);
  };

  return (
    <>
      {/* HEADER & NAVIGATION */}
      <header
        className={`header ${scrolled ? "scroll-header" : ""}`}
        id="header"
      >
        <nav className="nav container">
          <a href="#home" className="nav__logo">
            Sushi
          </a>

          <div
            className={`nav__menu ${menuOpen ? "show-menu" : ""}`}
            id="nav-menu"
          >
            <ul className="nav__list">
              {[
                ["home", "Home"],
                ["about", "About Us"],
                ["menu", "Menu"],
                ["new", "Special"],
                ["contact", "Contact"],
              ].map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={`nav__link ${
                      activeLink === id ? "active-link" : ""
                    }`}
                    onClick={linkAction}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="nav__close"
              id="nav-close"
              onClick={hideMenu}
              aria-label="Close navigation"
            >
              <i className="ri-close-large-line"></i>
            </button>
          </div>

          <button
            type="button"
            className="nav__toggle"
            id="nav-toggle"
            onClick={showMenu}
            aria-label="Open navigation"
          >
            <i className="ri-apps-2-line"></i>
          </button>
        </nav>
      </header>

      {/* MAIN */}
      <main className="main">
        {/* HOME SECTION */}
        <section className="home section" id="home">
          <div className="home__menu__text-1 grid home__container">
            <div className="home__data">
              <h1 className="home__title">
                Enjoy Delicious <br /> The <span>Japanese Foods</span>
              </h1>

              <p className="home__description">
                We serve the finest japanese cusine.
                <br />
                Prepared with carefully selected natural ingredients by a
                professional chef,
                <br />
                garanteeing a high-quality flavor. We hope you enjoy your meal.
              </p>

              <a href="#menu" className="button">
                Order Now
              </a>

              <Image
                src={imagePath("flower-japan.svg")}
                alt="Japanese flower"
                width={30}
                height={30}
                className="home__flower-1"
              />
              <Image
                src={imagePath("flower-japan.svg")}
                alt="Japanese flower"
                width={30}
                height={30}
                className="home__flower-2"
              />
              <Image
                src={imagePath("leaf-1.svg")}
                alt="Leaf"
                width={40}
                height={40}
                className="home__leaf-1"
              />
              <Image
                src={imagePath("leaf-1.svg")}
                alt="Leaf"
                width={40}
                height={40}
                className="home__leaf-2"
              />

              <h2 className="home__text">
                美 <br /> 味
              </h2>
            </div>

            <div className="home__images">
              <div className="home__blob"></div>

              {Array.from({ length: 6 }, (_, index) => (
                <Image
                  key={index}
                  src={imagePath(`home-img-${index + 1}.png`)}
                  alt={`Sushi decoration ${index + 1}`}
                  width={500}
                  height={500}
                  className={`home__img-${index + 1}`}
                />
              ))}

              <Image
                src={imagePath("flower-japan.svg")}
                alt="Japanese flower"
                width={30}
                height={30}
                className="home__flower-3"
              />
              <Image
                src={imagePath("flower-japan.svg")}
                alt="Japanese flower"
                width={30}
                height={30}
                className="home__flower-4"
              />
              <Image
                src={imagePath("leaf-2.svg")}
                alt="Leaf"
                width={35}
                height={35}
                className="home__leaf-3"
              />
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about section" id="about">
          <div className="about__menu__text-1 grid about__container">
            <div className="about__data">
              <span className="section__subtitle">
                About Us / 私たちについて
              </span>

              <h2 className="section__title">
                We Serve You The <br /> Authentic{" "}
                <span>Japanese Flavor</span>
              </h2>

              <p className="about__description">
                We have been operating for ten years to continue serving
                Japanese food, with authentic flavors that we will continue to
                naturalize for you.
              </p>

              <a href="#new" className="button">
                Special Menu
              </a>

              <Image
                src={imagePath("flower-japan.svg")}
                alt="Japanese flower"
                width={30}
                height={30}
                className="about__flower-1"
              />
              <Image
                src={imagePath("flower-japan.svg")}
                alt="Japanese flower"
                width={30}
                height={30}
                className="about__flower-2"
              />
              <Image
                src={imagePath("leaf-1.svg")}
                alt="Leaf"
                width={40}
                height={40}
                className="about__leaf"
              />

              <h2 className="about__text">日本</h2>
            </div>

            <div className="about__images">
              <div className="about__blob"></div>

              <Image
                src={imagePath("about-img.png")}
                alt="Japanese food"
                width={500}
                height={600}
                className="about__img"
              />
            </div>
          </div>
        </section>

        {/* MENU SECTION */}
        <section className="menu section" id="menu">
          <h2 className="section__title">Our Menu</h2>

          <div className="menu__container container">
            <h2 className="menu__text-1">
              寿 <br /> 司
            </h2>
            <h2 className="menu__text-2">
              拉 <br /> 麺
            </h2>

            {/* MENU CATEGORY TABS */}
            <Swiper
              className="menu__tabs"
              modules={[Thumbs]}
              slidesPerView="auto"
              watchSlidesProgress
              onSwiper={setThumbsSwiper}
            >
              {menuCategories.map((category, index) => (
                <SwiperSlide key={category.name}>
                  <button
                    type="button"
                    className="menu__button"
                    onClick={() => changeMenuCategory(index)}
                  >
                    <Image
                      src={imagePath(category.image)}
                      alt={category.name}
                      width={30}
                      height={30}
                    />
                    <span>{category.name}</span>
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* MENU FOOD CARDS */}
            <Swiper
              className="menu__content"
              modules={[Thumbs]}
              loop
              thumbs={{
                swiper:
                  thumbsSwiper && !thumbsSwiper.destroyed
                    ? thumbsSwiper
                    : null,
              }}
              onSwiper={(swiper) => {
                menuSwiperRef.current = swiper;
              }}
            >
              {menuCategories.map((category) => (
                <SwiperSlide key={category.name}>
                  <div className="menu__cards">
                    {category.dishes.map((dish) => (
                      <article className="menu__card" key={dish.name}>
                        <div className="menu__blob">
                          <Image
                            src={imagePath(dish.image)}
                            alt={dish.name}
                            width={200}
                            height={200}
                            className="menu__img"
                          />
                        </div>

                        <h2 className="menu__name">{dish.name}</h2>

                        <div className="menu__info">
                          <h3 className="menu__price">$8.99</h3>
                          <span className="menu__stock">10 available</span>
                        </div>
                      </article>
                    ))}
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>

        {/* NEW SECTION */}
        <section className="new section" id="new">
          <div className="new__container container grid">
            <div className="new__data">
              <span className="section__subtitle">
                Newly Added / 新しく追加された
              </span>

              <h2 className="section__title">
                Our Special Dish <br /> <span>Sashimi Oishi</span>
              </h2>

              <p className="new__description">
                We serve the best and freshest seafood eaten raw with soy
                sauce, grated ginger and wasabi, combining the authentic flavor
                of the Japanese for your palate.
              </p>

              <Image
                src={imagePath("flower-japan.svg")}
                alt="Japanese flower"
                width={30}
                height={30}
                className="new__flower-1"
              />
              <Image
                src={imagePath("flower-japan.svg")}
                alt="Japanese flower"
                width={30}
                height={30}
                className="new__flower-2"
              />
              <Image
                src={imagePath("leaf-1.svg")}
                alt="Leaf"
                width={40}
                height={40}
                className="new__leaf-1"
              />
              <Image
                src={imagePath("leaf-2.svg")}
                alt="Leaf"
                width={35}
                height={35}
                className="new__leaf-2"
              />

              <h2 className="new__text-1">日本</h2>
            </div>

            <div className="new__images">
              <div className="new__blob"></div>

              {Array.from({ length: 5 }, (_, index) => (
                <Image
                  key={index}
                  src={imagePath(`new-img-${index + 1}.png`)}
                  alt={`Special dish decoration ${index + 1}`}
                  width={500}
                  height={500}
                  className={`new__img-${index + 1}`}
                />
              ))}

              <Image
                src={imagePath("flower-japan.svg")}
                alt="Japanese flower"
                width={30}
                height={30}
                className="new__flower-3"
              />
              <Image
                src={imagePath("flower-japan.svg")}
                alt="Japanese flower"
                width={30}
                height={30}
                className="new__flower-4"
              />
              <Image
                src={imagePath("leaf-3.svg")}
                alt="Leaf"
                width={35}
                height={35}
                className="new__leaf-3"
              />

              <h2 className="new__text-2">刺身料理</h2>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact section" id="contact">
          <h2 className="section__title">
            Contact Us And Order <br /> The Best Sushi
          </h2>

          <div className="contact__container container grid">
            <h2 className="contact__text-1">
              日 <br /> 本
            </h2>
            <h2 className="contact__text-2">
              接 <br /> 触
            </h2>

            <div className="contact__content grid">
              <div className="contact__data">
                <h3 className="contact__title">Messages:</h3>

                <div className="contact__social">
                  <a
                    href="https://m.me/bedimcode"
                    target="_blank"
                    rel="noreferrer"
                    className="contact__social-link"
                    aria-label="Messenger"
                  >
                    <i className="ri-messenger-line"></i>
                  </a>

                  <a
                    href="https://api.whatsapp.com/send?phone=51123456789&text=Hello, more information"
                    target="_blank"
                    rel="noreferrer"
                    className="contact__social-link"
                    aria-label="WhatsApp"
                  >
                    <i className="ri-whatsapp-line"></i>
                  </a>

                  <a
                    href="mailto:medical@email.com"
                    className="contact__social-link"
                    aria-label="Email"
                  >
                    <i className="ri-mail-line"></i>
                  </a>
                </div>
              </div>

              <div className="contact__data">
                <h3 className="contact__title">Location:</h3>
                <address className="contact__address">
                  Lima - peru <br /> Av. The Trees #0123
                </address>
              </div>

              <div className="contact__data">
                <h3 className="contact__title">Phone:</h3>
                <address className="contact__address">
                  +0123(00)-765-4321 <br /> +00-0123456
                </address>
              </div>

              <div className="contact__data">
                <h3 className="contact__title">Attention:</h3>
                <address className="contact__address">
                  Monday - Friday
                  <br />
                  8am - 6pm
                </address>
              </div>
            </div>

            <div className="contact__newsletter grid">
              <p className="contact__description">
                Subscribe to the newsletter
              </p>

              <form
                className="contact__form"
                onSubmit={(event) => event.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="contact__input"
                  aria-label="Email address"
                  required
                />
                <button type="submit" className="contact__button button">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer__container container grid">
          <a href="#home" className="footer__logo">
            Sushi
          </a>

          <div className="footer__social">
            <a
              href="https://www.facebook.com/bedimcode"
              target="_blank"
              rel="noreferrer"
              className="footer__social-link"
              aria-label="Facebook"
            >
              <i className="ri-facebook-circle-line"></i>
            </a>

            <a
              href="https://www.instagram.com/bedimcode/"
              target="_blank"
              rel="noreferrer"
              className="footer__social-link"
              aria-label="Instagram"
            >
              <i className="ri-instagram-line"></i>
            </a>

            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
              className="footer__social-link"
              aria-label="Twitter"
            >
              <i className="ri-twitter-x-line"></i>
            </a>
          </div>

          <span className="footer__copy">
            &#169; All Rights Reserved By Bedimcode
          </span>
        </div>
      </footer>

      {/* SCROLL UP */}
      <a
        href="#home"
        className={`scrollup ${showScroll ? "show-scroll" : ""}`}
        id="scroll-up"
        aria-label="Scroll to top"
      >
        <i className="ri-arrow-up-line"></i>
      </a>
    </>
  );
}
