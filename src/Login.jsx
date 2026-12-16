import React, { useState } from 'react'; // React aur useState hook import karta hai

function Login({ onLoginSuccess }) { // Login component banaya aur success function receive kiya
    const [email, setEmail] = useState(''); // Email input ki value store karne ke liye state
    const [password, setPassword] = useState(''); // Password input ki value store karne ke liye state

    const handleSubmit = (e) => { // Form submit hone par chalne wala function
        e.preventDefault(); // Page ko refresh hone se rokta hai
        if (email.trim() && password.trim()) { // Check karta hai ki email aur password khali na hon
            onLoginSuccess(); // Sahi hone par App.jsx ko login success batata hai
        } else {
            alert('Please email aur password dono bharein!'); // Khali hone par alert dikhata hai
        }
    };

    return (
        <div style={{
            maxWidth: '400px', // Login card ki maximum chaudai set karta hai
            margin: '80px auto', // Card ko upar se 80px neeche aur screen ke beech mein rakhta hai
            backgroundColor: '#ffffff', // Card ka background white rakhta hai
            borderRadius: '12px', // Card ke konon ko gol karta hai
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)', // Halki shadow deta hai 3D look ke liye
            overflow: 'hidden' // Header ke gol konon ko bahar nikalne se rokta hai
        }}>
            {/* Top Blue Header */}
            <div style={{
                background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', // Blue gradient background deta hai
                color: '#ffffff', // Text color white rakhta hai
                padding: '25px', // Header ke andar charon taraf space deta hai
                textAlign: 'center' // Text ko center mein align karta hai
            }}>
                <h2 style={{ margin: 0, fontSize: '24px' }}>Welcome Back</h2> {/* Heading text */}
                <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#dbeafe' }}>
                    Login to view Jay's Resume {/* Sub-heading text */}
                </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} style={{ padding: '30px' }}> {/* Form submit par handleSubmit chalata hai */}
                <div style={{ marginBottom: '18px' }}> {/* Email box ke neeche gap deta hai */}
                    <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', fontSize: '14px' }}>
                        Email: {/* Email label */}
                    </label>
                    <input
                        type="email" // Email format input field
                        placeholder="example@email.com" // Box ke andar halka hint text
                        value={email} // Input ko email state se jodta hai
                        onChange={(e) => setEmail(e.target.value)} // Type karne par email state update karta hai
                        style={{
                            width: '100%', // Input box ko poori chaudai deta hai
                            padding: '10px', // Box ke andar space deta hai
                            borderRadius: '6px', // Konon ko halka gol karta hai
                            border: '1px solid #cbd5e1', // Patli grey border deta hai
                            boxSizing: 'border-box', // Padding ko width ke andar hi rakhta hai
                            fontSize: '14px' // Text ka size set karta hai
                        }}
                    />
                </div>

                <div style={{ marginBottom: '22px' }}> {/* Password box ke neeche gap deta hai */}
                    <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', fontSize: '14px' }}>
                        Password: {/* Password label */}
                    </label>
                    <input
                        type="password" // Dots mein password chhipane wala input field
                        placeholder="••••••••" // Password hint text
                        value={password} // Input ko password state se jodta hai
                        onChange={(e) => setPassword(e.target.value)} // Type karne par password state update karta hai
                        style={{
                            width: '100%', // Poori chaudai deta hai
                            padding: '10px', // Andar space deta hai
                            borderRadius: '6px', // Konon ko gol karta hai
                            border: '1px solid #cbd5e1', // Grey border deta hai
                            boxSizing: 'border-box', // Padding ko width ke andar rakhta hai
                            fontSize: '14px' // Font size set karta hai
                        }}
                    />
                </div>

                <button
                    type="submit" // Form submit karne wala button
                    style={{
                        width: '100%', // Button ko poori chaudai deta hai
                        padding: '12px', // Button ke andar space deta hai
                        backgroundColor: '#2563eb', // Button ka rang blue rakhta hai
                        color: 'white', // Text color white rakhta hai
                        border: 'none', // Default border hatata hai
                        borderRadius: '6px', // Konon ko gol karta hai
                        cursor: 'pointer', // Mouse le jaane par hand icon dikhata hai
                        fontSize: '16px', // Font size set karta hai
                        fontWeight: 'bold' // Text ko mota karta hai
                    }}
                >
                    Login {/* Button text */}
                </button>
            </form>
        </div>
    );
}

export default Login; // Login component ko export karta hai taaki App.jsx ise use kar sake