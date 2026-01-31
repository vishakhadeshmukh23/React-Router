export default function About() {
    return (
        <div className="py-16 bg-white">
            <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
                <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                    <div className="md:5/12 lg:w-5/12">
                        <img
                            src="https://img.freepik.com/free-vector/team-programmers-working-program-code-with-laptops-teamwork-male-female-professional-testers-coders-flat-vector-illustration-software-development-programming-lesson-concept_74855-22051.jpg"
                            alt="image"
                        />
                    </div>
                    <div className="md:7/12 lg:w-6/12">
                        <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
                          React development is driven by passionate learners and developers
                        </h2>
                        <p className="mt-6 text-gray-600">
                            Coder is a modern learning platform built for students and beginners who want to grow in the tech world. We focus on practical learning, real projects, and clear concepts so that learners can build confidence while coding.
                        </p>
                        <p className="mt-4 text-gray-600">
                            Our goal is to make programming simple, interactive, and useful for real-life applications. Whether you are just starting your journey or improving your skills, Coder helps you learn step by step with guidance and practice.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}