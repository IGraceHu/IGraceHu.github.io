import Head from 'next/head';
import Header from "@/components/header";
import Footer from "@/components/footer";
import Window from "@/components/window";
import DarkSection from "@/components/darksection";


export default function PocketPneuma({}) {
    
    return (
        <>
        <Head>
            <title>Pocket Pneuma</title>
        </Head>

        <Header small url="Isabelle Hu" route="projects">
            <h1>
                Pocket Pneuma
            </h1>
        </Header>

        <main className="overflow-y-hidden">
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-10 px-10 md:px-20 lg:px-30 xl:px-60 mt-30">
                <div>
                    <p>
                        Pocket Pneuma is a psychologically-informed prayer support resource created to support Christians in their prayer life, especially those with executive function difficulties.
                        <br /><br />
                        Pocket Pneuma is created by Sarah Shabet, and I was tasked with designing and developing a web and mobile application for it.
                        <br /><br />
                        <strong>Tools:</strong>
                        <br />
                        React, Next.js, React Native, Expo, Tailwind CSS, Material UI, Figma
                        <br /><br />
                    </p>
                    <a href="https://github.com/pocket-pneuma/pocket-pneuma.github.io" className="flex items-center hover:opacity-60 hover:cursor-point duration-200" target="_blank">
                        <img className="w-10 mr-2" src="/assets/icons/github.svg" />
                        <span className="pt-1">Web</span>
                    </a>
                    {/* <a href="https://github.com/pocket-pneuma/pocket-pneuma.github.io" className="flex items-center hover:opacity-60 hover:cursor-point duration-200" target="_blank"><img className="w-10 mr-2" src="/assets/icons/github.svg" /> Mobile</a> */}
                </div>
                <img src="/assets/projects/popn/logo-scale.png" alt="Pocket Pneuma Logo" />
            </section>

            <section className="pt-20">
                <div className="px-10 md:px-20 lg:px-30 xl:px-60">
                    <h2>Mobile Prototype</h2>
                </div>
                
                <div className="px-10 md:px-20 lg:px-30 xl:px-50">
                    <div className="relative mb-10">
                        <img className="cloud-float absolute hidden lg:block right-5 top-40 ml-auto w-80" src="/assets/bg/cloud-1.svg" />

                        <Window url="Modules" className="max-w-200">
                            <img src="/assets/projects/popn/mobile-modules.png" alt="Pocket Pneuma Mobile Prototype - Modules" />
                        </Window>
                    </div>

                    <div className="relative lg:-mt-25 mb-10">
                        <img className="cloud-float absolute hidden lg:block -left-10 bottom-40 ml-auto w-60" src="/assets/bg/cloud-3.svg" />

                        <Window url="Today" className="ml-auto max-w-200">  
                            <img src="/assets/projects/popn/mobile-today.png" alt="Pocket Pneuma Mobile Prototype - Today" />
                        </Window>
                    </div>

                    <div className="relative lg:-mt-30 mb-10">
                        <img className="cloud-float absolute hidden lg:block right-5 top-80 ml-auto w-80" src="/assets/bg/cloud-3.svg" />

                        <Window url="Session" className="max-w-200">
                            <img src="/assets/projects/popn/mobile-session.png" alt="Pocket Pneuma Mobile Prototype - Session" />
                        </Window>
                    </div>
                </div>
            </section>

            <section className="pt-20">
                <div className="px-10 md:px-20 lg:px-30 xl:px-60">
                    <h2>Web Prototype</h2>
                </div>
                <div className="px-10 lg:px-20 xl:px-40">
                    <img className="rounded-lg" src="/assets/projects/popn/web.png" alt="Pocket Pneuma Web Prototype" />
                </div>
                <div className="pt-10 px-10 lg:px-20 xl:px-40">
                    <Window url="Listen">
                        <img src="/assets/projects/popn/web-morning.png" alt="Pocket Pneuma Web Prototype - Morning" />
                        <img src="/assets/projects/popn/web-evening.png" alt="Pocket Pneuma Web Prototype - Evening" />
                    </Window>
                </div>
            </section>

            <DarkSection className="px-10 md:px-20 lg:px-30 xl:px-60">
                <h2>Accessibility</h2>
                <p>
                    While designing and developing the application with Sarah, she often joked that Pocket Pneuma's target audience is herself. She does have ADHD, thus not an inaccurate statement at all, so one of the priorities with Pocket Pneuma is to allow users to interact with the resource as absolutely simple as possible. <span className="highlight">"Just open the app and start listening!"</span>
                    <br/><br/>
                    Straight from the beginning, we established that there would be no required actions for the user to start using Pocket Pneuma. <span className="highlight">No login, no email verification, and no other barriers to entry.</span> Everything is stored locally, nothing is sent to any server. The web version is also a means to support this philosophy; if downloading the app is not desired, users can still access the full functionality through the web interface.
                    <br/><br/>
                </p>
                <p>
                    Accessibility Features:
                </p>
                <ul className="asterisk ml-2">
                    <li>WCAG-compliant color contrasts, each color indicating a module to easily differentiate topics.</li>
                    <li>A simple status indicator of progress throughout the intervention and straightforward reset options. We didn't want any user to feel any shame in missing sessions or wanting to start over.</li>
                    <li>Text size is adjustable and transcript text changes color to indicate current playback position.</li>
                    <li>Keyboard navigation and operability on all interactive elements, ensuring a seamless experience for users with diverse abilities.</li>
                    <li>An "isolated" view mode, minimizing distractions while listening and following along.</li>
                </ul>
            </DarkSection>
            <section className="pt-20 px-10 md:px-20 lg:px-30 xl:px-60">
                <p>
                    Pocket Pneuma is still in development, but I'm very excited to continue to learn React Native and improve my skills in mobile development. I hope that Pocket Pneuma can be a resource that helps people in their prayer life, and I look forward to seeing how it can grow and improve in the future.
                </p>
                <a type="button" className="button mx-auto mt-10 block w-fit" href="https://pocket-pneuma.github.io/" target="_blank">
                    Pocket Pneuma Website
                </a>
            </section>
        </main>
        <Footer />
        </>
    )
}