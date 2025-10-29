A collection of times I failed in my career to be used in interview context that follow the **CARL** method (**C**ontext, **A**ction, **R**esult and **L**earnings).

# Redux refactor for the Hub at WPMU DEV 
### Definition of failure 
I define failure as overpromising on a task and then underdelivering because I want to be proud of the work I produce. 

### Context 
Back in my time at WPMU DEV, I joined the Hub team that was focused on building this huge dashboard that had the focus to help the company's clients to manage their WordPress sites in every aspect. Hosting, updates, installation, and even content creation were all under the same app that they built in React, consuming the WordPress API. 

This was my first time working with a company that had hundreds of employees, and I had many of them actively working with me on this project. 

### Action 
Talking with my Lead about tasks I could work on, I noticed that the project had the state management spread all over the place. 

And all of this was well before the introduction of Hooks in React, when components that held any kind of business logic had to be written following the Object Oriented Programming paradigm involving multiple lines of code. 

While Redux, a powerful state management library, was installed into the project, it wasn't used much. 

Eager to make a good impression, I proposed to my Lead to let me work on centralizing state management with it every time I didn't have something more urgent to work on. He happily accepted my proposal, and I began work on it as I had some spare time. 

### Result 
The project had a massive codebase, and many people worked on it. While I had this task on the side without any specific deadline, it took me several months to close it, especially because I didn't communicate my attempt to the entire team, and new features that were introduced followed the previous approach that leveraged the local state management instead of embracing the global state with Redux that I was implementing. 

### Learning 
This experience taught me the importance of **aligning with the entire team** and also **writing documentation** that other developers can rely on. 

I make sure to apply both approaches in every team I am part of, because I noticed how helpful it is to share your ideas and tasks with the entire team even before starting to work on it.

# Building the multi-step modal at Adesso.it
### Definition of failure
Failure to me is taking action too early in the development process. While a task can have clear specs, that does not mean that my approach is understood from the entire team that has to work on my deliverables.

### Context
In this particular example, it was my first weeks at the company, and I was asked to create a complex component that my colleagues had to work with and leverage for the following sprints.

The task was create a generic multi-step modal component where the pagination was driven by the form state it was holding. In simple terms, user was able to move forward to the next step only if the proper information was filled and valid.

But on top of that, the same modal had to be able to wrap any kind of form that had plenty of dynamic fields and had to validate different kind of information. 

### Action
I then started to whiteboard my approach and present it to my Lead. Once I got his stamp of approval, I've started to work on the component and the first form to test that my assumptions were right.

I ended up releasing the form as scheduled, but we were in a rush to implement multiple forms with this feature and the pace I had to follow didn't allow me to write proper documentation and examples able to describe the way I planned to use such component.

### Result
As a result, my colleagues started to use my component but while I was reviewing their PRs I noticed that they didn't properly understood the approach I took there.

Since it looked faster, they started to add conditionals inside the first form schema I created, even though it was in a separate file with a proper naming that identified the planned use case.

This practice started to increase the complexity of the logic causing few bugs that transformed in a waterfall of issues since the deep interconnection within the components and the validation logic.

Before the situation went out of control, I talked about the arising issue and took responsability at the refinement meeting. At the following spring planning event I asked for a couple of days where I could prepare proper documentation and refactor the code published by my colleagues to handle the situation and align the team with the planned approach.

I ended up finish the documentation half a day earlier and this let me to give a presentation to my colleagues to better describe the proper approach while answering their questions. Once we were aligned, the delivery of new features ran smotly resulting also in a considerable reduction in bugs. The following sprint QA reduced the amount of bugs related to the multi-step modal and the forms by ~80%.

### Learning
This experience thought me that documenting your work is a fundamental part of this work, and it does not matter the amount of pressure you have on your shoulder. Even if you're able to ship fast, you have to present your approach to the entire team because you never know how they will use the code you wrote.