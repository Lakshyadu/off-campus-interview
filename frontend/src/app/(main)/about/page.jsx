import React from 'react'
import styles from "./about.module.css";
const About = () => {
  return (
    <div>
      
    <div>
      <>
        <header className={`bg-white text-center ${styles.header}`}>
          <h1 className='text-black font-bold '>About Us</h1>
        </header>
        <main className={styles.main}>
          <section className={styles.card}>
            <h2 className="text-3xl text-black font-bold mb-2">
              Our<span className="text-blue-700">Company</span>
            </h2>
            <p>
              At Office Space, we&apos;re dedicated to revolutionizing the way you
              work. We understand that the traditional office model doesn&apos;t
              always suit the diverse needs of modern businesses and
              professionals. That&apos;s why we&apos;ve crafted a flexible office space
              solution that adapts to you.
            </p>
          </section>
          <section className={styles.card}>
            <h2 className="text-3xl text-black font-bold my-4">Our<span className="text-blue-700">Mission</span></h2>
            <p>
              Our mission is simple: to provide a dynamic workspace that fosters
              productivity, collaboration, and innovation. We believe that where
              you work should empower you to do your best work, whether you&apos;re a
              freelancer, startup, or established corporation.
            </p>
          </section>
          <section className={styles.card}>
            <h2 className="text-3xl text-black font-bold my-4">Our<span className="text-blue-700">Spaces</span></h2>
            <p>
            From private offices and dedicated desks to shared coworking areas and meeting rooms, we have a space that&apos;s perfect for you. Our thoughtfully designed environments are equipped with high-speed internet, ergonomic furniture, and everything else you need to thrive.
            </p>
          </section>
        </main>
        <footer className={`bg-blue-700 ${styles.footer}`}>
          <p>© 2024 office Space. All rights reserved.</p>
        </footer>
      </>
    </div>
  


    </div>
  );
}

export default About;