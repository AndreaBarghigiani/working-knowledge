In order to get started with OpenAI our project needs the `openai` npm package. This package allow us to create a client with the following code:
```js
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: 'My API Key', // defaults to process.env["OPENAI_API_KEY"]
});
```
To keep your API Key secure, as suggested by the comment, it is a good approach to store it into your `OPEN_API_KEY` inside the `.env` file.

Once you have the client you'll be ready to make your first calls. You can [check the docs](https://github.com/openai/openai-node/blob/HEAD/api.md) to know all the capabilities but the easiest and fastest approach it'll be to leverage the chat completions API as follow:
```js
const messages = [
	{
		role: 'system',
		content: ''
	},
	{
		role: 'user',
		content: ''
	}
]

const response = await openai.chat.completions.create({
	model: 'gpt-4',
	messages,
})
```
To increase readability, we have separated the `messages` array into its variables, and as you can see, it accepts several objects that will always have the same structure `{role, content}`.

In the code snippet above, we've introduced two roles: *system* and *user*.

The *system* role is optional and helps us *set the stage* by informing the AI about the behavior we expect.

The *user* role is where we can ask the question we need an answer for. 

Now that we have all the information we want to send to OpenAI it's time to make that call with the method that the `openai` package provides to us: `openai.chat.completions.create` where, on top of the `messages`, we also can specify the `model` we want to use.

> OpenAI provides a nice selection for the models we can use, check [this list](https://platform.openai.com/docs/models/continuous-model-upgrades) if you want to know more about.

Once we make a request, the response will have the following structure:
```js
{
  id: 'chatcmpl-8OqYvkqMASnNQci5t2bu36X8RulyF',
  object: 'chat.completion',
  created: 1700932613,
  model: 'gpt-4-0613',
  choices:
    [
      {
        index: 0,
        message:
          {
            role: 'assistant',
            content: "",
          },
        finish_reason: 'stop',
      },
    ],
  usage: { prompt_tokens: 44, completion_tokens: 66, total_tokens: 110 },
}
```
We can ignore most of the information we get back for now, **except** the `choices` array containing the answer we're looking for inside the `message` object. As you can see, the structure is really close to one of the `messages` we sent; the main difference here is the `role`.

The presence of the `assistant` role tells us that the object contains the response of the AI and allow us to ask following questions by extending the original `messages` with this object **and** the new question from the user:
```js
const messages = [
	{
		role: 'system',
		content: '', // Set the stage for the conversation
	},
	{
		role: 'user',
		content: '', // First question
	},
	{
		role: 'assistant',
		content: '', // First answer
	},
	{
		role: 'user',
		content: '', // Second question
	}
]
```
Now if we send a new request to `openai.chat.completions.create` with this array, we will be able to get a new answer and provide the full context of the conversation.
