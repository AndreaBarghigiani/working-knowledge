Seems like everyone is leveraging Markdown to let their AI Agents "have a memory".

But there's something better, faster and simplier to use. Do you want to know what?

I don't want you to get me wrong, I am not saying that all MarkDown files are bad in the context of AI Agents. I use them ALL THE TIME.

Thanks to AGENTS.md I can tell my agent how the project is structured, which commands are available, the development process I want it to follow and even provide an index of all the SKILL.md present and when it should check for them.

Since I learned how to leverage SKILL.md my Agent(s) write code the way I LIKE. They follow the proper abstractions, create beautiful component that are easy to use, structure the codebase as I told it and many more aspects that improves my quality of life.

Damn, I also use MarkDown with my Architect to review the plan it produced!

But there is one part where I DO NOT use Markdown files, even though many expert suggested me to do. And you know what's that?

Task Management

A few months ago we had the "spec driven development" approach, and with the help of my Architect I feel like I'm doing it. But the missing piece from this movement was Task Management. 

You had to handle task via MarkDown files 🤯

It did not matter the system. Spec Kit, BMAD, OpenSpec and even Agent OS...

All of them wanted you to structure your entire project in multiple Markdown files 😮

But I've found something better. I found Beads 🎉

Beads is a powerful issue tracker created for agents. It provides you a rich CLI that your agents can use to create, edit, discover and close all the tasks related to my project!

And everything is inside a single JSON file that you can easily sync.

Wait, what?!? A JSON file? So we go from Markdown that are easy to read for humans, to a JSON structure that only machines are able to read easily?

Well, yes. And no 😄

The way you can sync all your tasks with your team is indeed with a JSON file, but that's only useful to keep all the team on track BUT to use it inside your computer you can have Beads generate an SQLite database out of it to make your experience incredibly faster and thanks to the many GUI that are popping out, you can also manage all the task with nice interfaces. Even though my suggestion is to let your Agent handle the task by itself!

All you have to do is to 'brew install beads' (other options in the repo, link in the first comment) and then use 'beads init' to start leveraging its power.

Once this part is done, you (or better yet your agent) have access to useful commands:
- bd create: to create a new task
- bd ready: to get a list of ready to work tasks
- bd set-state <task-id> "In Progress": move into a work in progress state, depending on your settings
- bd close <task-id> and the task is done

Now you, or better yet your agent, have  all you need to start working with it. There are many more commands for this CLI so don't forget your agent to run a `bd --help` if it feels like it does not know enough about the program.

Let me know in the comments if you want to know more about the project and how I use it while developing my app. Or do something even better, share your experience!

📿