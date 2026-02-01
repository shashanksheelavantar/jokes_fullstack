import express from 'express';
const app = express();

app.get('/',(req,res)=>{
    res.send('server is lissening');
});

app.get('/api/jokes',(req,res)=>{
    const jokes = [
  {
    id: 1,
    title: "Dark Mode Love",
    content: "Why do programmers prefer dark mode? Because light attracts bugs."
  },
  {
    id: 2,
    title: "Computer Break",
    content: "I told my computer I needed a break, and it said: 'No problem — I'll go to sleep.'"
  },
  {
    id: 3,
    title: "JavaScript Money",
    content: "Why did the JavaScript developer go broke? Because he kept using `var` instead of `const`."
  },
  {
    id: 4,
    title: "Debugging Life",
    content: "Debugging is like being a detective in a crime movie where you are also the murderer."
  },
  {
    id: 5,
    title: "Nature vs Devs",
    content: "Why do developers hate nature? Too many bugs."
  }
];
    res.send(jokes);
});

const port = process.env.PORT || 3000;

app.listen(port,() =>{
    console.log(`Server is lisining at port ${port}`)
});