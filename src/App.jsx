const App = () => {
    return (
        
        <div className="navbar bg-base-100 shadow-sm justify-center"> 
        
            
            <div className="container mx-auto px-4 max-w-8xl w-full"> 
                
                <div className="flex justify-between w-full">
                    
                    <div> 
                        <h1 className="font-bold text-xl">CS — Ticket System</h1>
                    </div>
                    
                   { /* Right Section (ul and button) */}
                    <div className="flex gap-6">
                        <ul className="flex gap-5 menu menu-horizontal px-1">
                            <li key="home">Home</li>
                            <li key="faq">FAQ</li>
                            <li key="changelog">Changelog</li>
                            <li key="blog">Blog</li>
                            <li key="download">Download</li>
                            <li key="contact">Contact</li>
                        </ul>
                        <button className="btn btn-primary">+ New Ticket</button>
                    </div>
                </div>
            </div>
            
        </div>
    );
};

export default App;