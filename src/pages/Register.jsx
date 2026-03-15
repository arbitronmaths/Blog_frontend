import { useState} from "react";
import API from "../api/axios";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [bio, setBio] = useState("");
    
    const handleRegister = async (e) => {
        e.preventDefault();
        
        try {
            const res = await API.post("/auth/signup", {
                name,
                email,
                password,
                bio
            });
            alert("Registration successful");
        } catch (error) {
            console.log(error.response?.data);
            alert(error.response?.data?.message || "Registration failed");
        }
    }

    return (
        <div className="flex items-center justify-center min-h-[90vh] bg-gradient-to-br from-blue-50 to-purple-100">
            <div className="w-full max-w-md mx-auto bg-white bg-opacity-95 p-10 rounded-2xl shadow-2xl border border-blue-200">
                <h2 className="text-4xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-500 mb-8 tracking-tight drop-shadow">
                    Register
                </h2>
                <form onSubmit={handleRegister} className="space-y-6">
                    <div>
                        <input 
                            type="text"
                            placeholder="Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 text-lg transition"
                            required
                        />
                    </div>
                    <div>
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 text-lg transition"
                            required
                        />
                    </div>
                    <div>
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 text-lg transition"
                            required
                        />
                    </div>
                    <div>
                        <input
                            type="text"
                            placeholder="Bio"
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 text-lg transition"
                        />
                    </div>
                    <button 
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all shadow-md text-lg"
                    >
                        Register
                    </button>
                </form>
            </div>
        </div>
    )
};

export default Register;