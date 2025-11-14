"use client"
function Page() {
    const onSend = (data: string) => {
        console.log(data);
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = formData.get('name') as string;
        onSend(name);
    }

    return (
        <div className="flex flex-col justify-center items-center min-h-screen">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <label>
                    name: 
                    <input 
                        type="text" 
                        name="name"
                        placeholder="your name" 
                        className="outline-0 border border-gray-300 rounded px-2 py-1 ml-2"
                    />
                </label>
                <button 
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                >
                    send
                </button>
            </form>
        </div>
    );
}

export default Page;