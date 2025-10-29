There are several way to train the model we use with AI, the *"Few Shots" approach* is the one where we provide few examples on how we expect the answer to be given.

There is nothing complex to implement, we will leverage the `messages` array that we provide by adding the examples spaced by a custom separator that we will communicate.

For example, this is a valid approach on how we can implement this technique:
```js
sync function fetchReport(data) {
    /** 
     * Challenge:
     * 1. Refactor this api call to include two examples. 
     *    Remember to use separators.
     * 
     * 🎁 See examples.md for examples
     * **/
    const messages = [
        {
            role: 'system',
            content: 'Brief description to set the role of the AI. Use the examples provided between ### to set the style of your response.' // The last part is where we tell the AI how it'll be able to understand the examples
        },
        {
            role: 'user',
            content: `This is my user question?
            ###
            Example #1
            ###
            ###
            Example #2
            ###
            `
        }
    ]
```
Keep in mind that training like that our AI will **increase the tokens we use**.