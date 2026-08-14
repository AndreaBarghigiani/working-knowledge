There's something wrong in the way we leverage SKILL.md files that can cost you a lot of back and forth with your agent.

I've experiemented with it, quite extensively, and I am about to present you my own process.

Recently the same Vercel "noticed" that provide the Next.js documentation via skills didn't work properly.

If they let the AI Agent fly free try to accomplish tasks, the success rate was as low as a 53%.

That's just the same chances you get from a coin flip 😮

But you are the Human in the Loop, you're steering the wheel, and if you remember the agent that you have relevant skills available you will improve the success rate, right? 

right?

Well it turns out that while the situation improves, it does only by a small amount by reaching a 79%

And while Vercel declare a stunning 100% success rate when you drop your entire skills index inside AGENTS.md, documentation that you have to compress to keep everything inside the context window of your agent. 

But you know what kind of AGENTS.md file you end up with?

Simply put: a mess.

A file where there is no space, no sort of formatting and where the information are not even separated. Something that only a machine is able to understand and to work with. 

So my process has been a bit different and I am happy to stick with the declared 79% success rate. Maybe it is because I am just building my side project and I do not have to rush to respect a specific deadline, but in full honestly I do not mind to "remember" my agent that it didn't follow a specific skill 😊

Here's the breakdown of how I use the skills when I work with an AI Agent:
1. I ask the planning Agent to analyze my task making sure that it'll read all relevant skills 
2. while reviewing the plan, I make sure that the knowledge that are inside my skills have been implemented
3. if I see something wrong, I ask it to review the skills it didn't follow and apply them back to the plan
4. I'll repeat this process until the plan assumes a shape that I am proud of
5. then I'll ask to write in a MarkDown file the plan, because I want to delegate to the Task Orchestrator
6. once opened a new session with the Task Orchestrator, I point it to the plan and I remember it to delegate to sub-agents the single tasks in the plan and I tell it to tell the sub-agents have to read first the dedicated skills relevant to the task
This is the process I follow while working with my agents, and it allowed me to complete many tasks with a high rate of success. 