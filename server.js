const express=require("express");

const app=express();

app.use(express.json())

const events=[

    {
        id: 1,
        name: "Tech Fest",
        location: "SASTRA",
        tickets: 100
    },
    {
        id: 2,
        name: "Hackathon",
        location: "Chennai",
        tickets: 50
    }

]

app.get("/api/events",(req,res)=>{
    res.json(events)
})

app.get("/api/events/:id",(req,res)=>{
    const id=req.params.id;
    const event=events.find((e)=>e.id===Number(id))

    if(!event){
        return res.status(404).json({
            message:"Event not found"
        })
    }
    res.json(event)
})

app.post("/api/events",(req,res)=>{
    const newEvent={
        id:events.length+1,
        name:req.body.name,
        location:req.body.location,
        tickets:req.body.tickets
    }

    events.push(newEvent);

    res.status(201).json(newEvent);
})

app.listen(8000,()=>{
    console.log("server started running on port 8000")
    
})