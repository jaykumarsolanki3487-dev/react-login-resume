import React from 'react'; // React library import karta hai

function Resume({ onLogout }) { // Resume component banaya aur logout function receive kiya
    const skills = ['React.js', 'Java', 'JavaScript', 'HTML5', 'CSS3', 'Git & GitHub', 'IntelliJ IDEA']; // Technical skills ki array list

    return (
        <div style={{
            maxWidth: '800px', // Resume card ki maximum chaudai set karta hai
            margin: '40px auto', // Card ko upar-neeche 40px gap aur beech mein center karta hai
            backgroundColor: '#ffffff', // Background white rakhta hai
            borderRadius: '12px', // Card ke konon ko gol karta hai
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)', // Halki shadow deta hai
            overflow: 'hidden' // Header ke gol konon ko bahar nikalne se rokta hai
        }}>

            {/* 1. TOP HEADER SECTION */}
            <div style={{
                background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', // Blue gradient background deta hai
                color: '#ffffff', // Text color white rakhta hai
                padding: '35px 40px', // Header ke andar space deta hai
                display: 'flex', // Naam aur Logout button ko ek line mein rakhta hai
                justifyContent: 'space-between', // Naam left mein aur button right mein bhejta hai
                alignItems: 'center', // Dono ko vertically ek seedh mein rakhta hai
                flexWrap: 'wrap', // Chhoti screen par neeche shift hone deta hai
                gap: '15px' // Elements ke beech gap rakhta hai
            }}>
                <div>
                    <h1 style={{ margin: '0 0 8px 0', fontSize: '32px', letterSpacing: '0.5px' }}>
                        Jay Kumar Solanki {/* Aapka naam */}
                    </h1>
                    <p style={{ margin: 0, fontSize: '18px', color: '#dbeafe', fontWeight: '500' }}>
                        B.Tech CSE Student & Aspiring Developer {/* Aapka role */}
                    </p>
                </div>

                {/* Logout Button */}
                <button
                    onClick={onLogout} // Click karne par App.jsx ka logout function chalata hai
                    style={{
                        padding: '10px 20px', // Button ke andar space deta hai
                        backgroundColor: '#ef4444', // Red background color deta hai
                        color: 'white', // Text color white rakhta hai
                        border: 'none', // Default border hatata hai
                        borderRadius: '6px', // Konon ko gol karta hai
                        fontWeight: 'bold', // Text ko bold karta hai
                        cursor: 'pointer', // Hand icon dikhata hai
                        boxShadow: '0 2px 6px rgba(0,0,0,0.2)' // Halki shadow deta hai
                    }}
                >
                    Logout {/* Button text */}
                </button>
            </div>

            {/* 2. CONTACT INFO BAR */}
            <div style={{
                backgroundColor: '#f8fafc', // Halka grey background deta hai
                padding: '15px 40px', // Andar space deta hai
                borderBottom: '1px solid #e2e8f0', // Neeche patli line banata hai
                display: 'flex', // Saari details ko ek line mein rakhta hai
                flexWrap: 'wrap', // Chhoti screen par wrap karta hai
                gap: '20px', // Har item ke beech gap deta hai
                fontSize: '14px', // Font size set karta hai
                color: '#475569' // Text color dark grey rakhta hai
            }}>
                <span>📧 jayks.2529@itmuniversity.org</span> {/* Email ID */}
                <span>📱 +91 6XXXXXXXXX</span> {/* Phone number */}
                <span>📍 Raipur, Chhattisgarh</span> {/* Location */}
                <a
                    href="https://github.com/jaykumarsolanki3487-dev" // GitHub profile URL
                    target="_blank" // Link ko naye tab mein kholta hai
                    rel="noreferrer" // Security attribute
                    style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '500' }} // Link styling
                >
                    🔗 github.com/jaykumarsolanki3487-dev {/* GitHub display text */}
                </a>
            </div>

            {/* 3. MAIN RESUME CONTENT */}
            <div style={{ padding: '35px 40px' }}> {/* Main content ke charon taraf space deta hai */}

                {/* CAREER OBJECTIVE */}
                <section style={{ marginBottom: '30px' }}> {/* Section ke neeche gap deta hai */}
                    <h2 style={{
                        fontSize: '20px', // Heading size
                        color: '#1e3a8a', // Dark blue text
                        borderBottom: '2px solid #3b82f6', // Heading ke neeche blue line
                        paddingBottom: '6px', // Line aur text ke beech gap
                        marginBottom: '12px' // Neeche gap
                    }}>
                        Career Objective {/* Section title */}
                    </h2>
                    <p style={{ lineHeight: '1.7', color: '#374151', margin: 0 }}>
                        A dedicated B.Tech Computer Science student with a strong interest in web development and programming. Looking for opportunities to build clean, user-friendly applications using React and Java while learning new technologies. {/* Objective text */}
                    </p>
                </section>

                {/* TECHNICAL SKILLS */}
                <section style={{ marginBottom: '30px' }}> {/* Section ke neeche gap deta hai */}
                    <h2 style={{
                        fontSize: '20px', // Heading size
                        color: '#1e3a8a', // Dark blue text
                        borderBottom: '2px solid #3b82f6', // Neeche blue line
                        paddingBottom: '6px', // Padding
                        marginBottom: '15px' // Margin
                    }}>
                        Technical Skills {/* Section title */}
                    </h2>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}> {/* Badges ko line mein gap ke saath rakhta hai */}
                        {skills.map((skill, index) => ( // Har skill ke liye ek badge banata hai
                            <span
                                key={index} // Har badge ki unique ID
                                style={{
                                    backgroundColor: '#eff6ff', // Halka blue background
                                    color: '#1d4ed8', // Dark blue text
                                    padding: '8px 16px', // Badge ke andar space
                                    borderRadius: '20px', // Gol pill jaisa shape
                                    fontSize: '14px', // Font size
                                    fontWeight: '600', // Semi-bold text
                                    border: '1px solid #bfdbfe' // Patli blue border
                                }}
                            >
                {skill} {/* Skill ka naam dikhata hai */}
              </span>
                        ))}
                    </div>
                </section>

                {/* PROJECTS */}
                <section style={{ marginBottom: '30px' }}> {/* Section ke neeche gap */}
                    <h2 style={{
                        fontSize: '20px', // Heading size
                        color: '#1e3a8a', // Dark blue text
                        borderBottom: '2px solid #3b82f6', // Neeche blue line
                        paddingBottom: '6px', // Padding
                        marginBottom: '15px' // Margin
                    }}>
                        Projects {/* Section title */}
                    </h2>
                    <div style={{
                        backgroundColor: '#f9fafb', // Card ka halka background
                        padding: '18px', // Card ke andar space
                        borderRadius: '8px', // Gol kone
                        borderLeft: '4px solid #3b82f6' // Left side mein blue patti
                    }}>
                        <h3 style={{ margin: '0 0 8px 0', fontSize: '17px', color: '#111827' }}>
                            Login & Personal Resume Web App {/* Project title */}
                        </h3>
                        <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.6', color: '#4b5563' }}>
                            Built a responsive web application using React.js and Vite. Implemented user login state management to switch smoothly between the login screen and a personal portfolio resume page. {/* Project description */}
                        </p>
                    </div>
                </section>

                {/* EDUCATION */}
                <section>
                    <h2 style={{
                        fontSize: '20px', // Heading size
                        color: '#1e3a8a', // Dark blue text
                        borderBottom: '2px solid #3b82f6', // Neeche blue line
                        paddingBottom: '6px', // Padding
                        marginBottom: '12px' // Margin
                    }}>
                        Education {/* Section title */}
                    </h2>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}> {/* Degree left aur year right mein */}
                        <div>
                            <strong style={{ fontSize: '16px', color: '#111827' }}>
                                Bachelor of Technology (B.Tech) in Computer Science & Engineering {/* Degree name */}
                            </strong>
                            <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#6b7280' }}>
                                ITM University, Raipur {/* University name */}
                            </p>
                        </div>
                        <span style={{ fontSize: '14px', fontWeight: '600', color: '#3b82f6' }}>
              2025 – 2029 {/* Passing years */}
            </span>
                    </div>
                </section>

            </div>
        </div>
    );
}

export default Resume; // Resume component ko export karta hai