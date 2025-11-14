"use client"

import { useState } from "react";
import { useForm } from "react-hook-form";

function Page() {

    type FormValues = {
        name:string;
    }

    type MessageTyepe = {
        text:string;
        id:Number
    }

    const [EventSourceStatus,setEventSourceStatus] = useState<"Connected" | "Connecting" | "Closed">("Closed");
    const [message,setMessage] = useState<MessageTyepe[]>([]);

    const {register,handleSubmit} = useForm<FormValues>()

    const onSend = (data: FormValues) => {
        if (data.name === ""){
            return
        }

        const eventSource = new EventSource('http://localhost:5000/event-stream')

        if (eventSource.CONNECTING){
            setEventSourceStatus("Connecting");
        }

        eventSource.onopen = ()=>{
            setEventSourceStatus("Connected"); 
        }

        eventSource.onmessage = (event)=>{
            setMessage(prev=>[...prev,{text:event.data,id:prev.length}])
        }

        console.log(message)

    }

    return (
        <div className="flex flex-col justify-center items-center min-h-screen">
            <form onSubmit={handleSubmit(onSend)} className="flex flex-col gap-4">
                <label>
                    name: 
                    <input 
                        type="text" 
                        {...register('name')}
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