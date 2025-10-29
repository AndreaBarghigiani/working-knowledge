This is a (not complete) list of the work I've done in the past and that I am most proud of.
## The Hub
**Company**: WPMU DEV
**Timeframe**: 2020 - 2021
**Link**: https://wpmudev.com/site-management/

This has been one of my favorite working experiences, for sure. I jumped in, and the development for the app had already started, while still not launched. So, my role in the team was focused on creating new features and fixing the bugs the QA team was able to find.

While working on it, I noticed that the state management approach was all over the place. Some parts were written in Redux, while others used the standard `this.state` approach. Once I identified the problem, after the approval of my Lead Dev, I refactored the entire codebase to leverage Redux as a single source of truth of the app for the states shared between components.

Besides that, some other things that I think are worth mentioning are:
- **D'nD General Component**: while we already had excellent libraries to implement a drag-and-drop effect in React, I was tasked to create one from scratch that was accessible, respected the design, and could accept different kinds of children. 
- **Adaptable Label**: since the user of the Hub was able to set any color to differentiate the WordPress installation, the color was also used as a background of an avatar with the initial of the project. So I implemented a function to set the text color based on WCAG AA color contrast.
- **ChartJS Customization**: as with any other dashboard, the Hub also needed some charts to summarize the collected data. I customized the library pretty heavily to align it with the design.

#### Technologies 
#React #Redux #StyledComponents #ChartJS

## Borgo
**Company**: OddCamp
**Timeframe**: 2021 - 2023
**Link**: https://www.borgohypotek.se/

This was an exciting project where I collaborated with my Lead Developer to build the dashboard for this savings account application. We built it from the ground up from the Figma design and had some challenges.

The biggest one was focused on how the new Ruby on Rails approach, called Hotwire, could handle async data and keep in sync the various components of the page. 

While working on this project, I was tasked to learn all the details of this new approach and guide its implementation supporting our Lead Developer in applying the necessary changes to the internal boilerplate.

#### Technologies
#Ruby-on-Rails #Hotwire #SCSS

## Naturkartan
**Company**: OddCamp
**Timeframe**: 2021 - 2023
**Link**: https://www.naturkartan.se/en/

It was an interesting project where we had to work with Ruby on Rails to create the entire application that gave the fundamentals to the CMS where the user to handle multiple languages and provide custom tourist trails to promote Sweden.

#### Technologies 
#Ruby-on-Rails #SCSS #GoogleMaps

## Illumia Order Entry
**Company**: Enhancers
**Timeframe**: 2023
**Link**: https://oew.illumia.it/

Built a multi-step multi-option form that consumed the client REST API and developed a custom CMS with Strapi to allow the client to customize several application parts. One of the most challenging parts of the project was handling the ever-changing client requests and finding intelligent ways to advise for the proper implementation of his ideas.

#### Technologies
#React #Zustand #SCSS #ReactQuery #tRPC #Strapi

## SkillSherpa
**Company**: DigiTrails
**Timeframe**: 2024
**Link**: https://app.skillsherpa.ai/

This was one of the main SaaS apps I built with DigiTrails, where I was fully in charge of its development. I handled everything from the frontend to the database schema, and the experience was fulfilling because I had to align the work with the Data Science team while collaborating closely with the UI/UX designer.

#### Technologies
#React #NextJS #TailwindCSS #PostgreSQL #DrizzleORM #Stripe

