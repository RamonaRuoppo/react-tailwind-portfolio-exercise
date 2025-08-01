import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
    return <section id="about" className="py-24 px-4 relative"> 
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                About <span className="text-primary"> Me</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h3 className="text-2xl font-semibold">Passionate Swift & Flutter Developer</h3>
                    <p className="text-muted-foreground">
                        With over 2 year of experience in mobile development, I specialize in
                        creating responsive, accessible, and performant mobile applications 
                        using modern technologies.
                    </p>
                    <p className="text-muted-foreground">
                        I am an Apple Developer Academy alumna, where I worked on real-world projects, 
                        refining my skills in Swift, UIKit, SwiftUI, and UI/UX design. During the Pier Program, 
                        I collaborated with stakeholders on major iOS projects, gaining hands-on experience 
                        in app development and teamwork.
                    </p>
                    <p className="text-muted-foreground">
                        Currently, I am pursuing a Bachelor’s Degree in Computer Science, where I am 
                        deepening my knowledge of software development and computational problem-solving. 
                        I also hold a Bachelor’s Degree in Digital Cultures and Communication, which has 
                        given me a strong understanding of the intersection between technology, media, and user engagement.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                        <a href="#contacts" className="cosmic-button">
                            Get In Touch
                        </a>
                        <a href="" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">
                            Download CV
                        </a>
                    </div>
                </div>
                <div className="grid grid-cols-1 gap-6">
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                            <Code className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">Mobile Development</h4>
                                <p className="text-muted-foreground">Creating responsive mobile applications with modern frameworks.</p>
                            </div>
                        </div>
                    </div>
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                            <User className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">UI/UX Design</h4>
                                <p className="text-muted-foreground">Designing intuitive user mobile interfaces and seamless user experiences.</p>
                            </div>
                        </div>
                    </div>
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                            <Briefcase className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">Project Management</h4>
                                <p className="text-muted-foreground">Leading projects from conception to completion with agile methodologies.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
};