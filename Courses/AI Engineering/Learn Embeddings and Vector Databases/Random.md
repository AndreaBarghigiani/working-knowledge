An Embedding means the process that the AI makes to translate a word, image, document or other form of data into a set of coordinates in the vectors table.

This process allows to quicky find correlations.

OpenAI has a nice [documentation page](https://platform.openai.com/docs/guides/embeddings/what-are-embeddings) about this. 

We can create embeddings with the OpenAI API endpoint `openai.embeddings.create`. This will take an object parameter and commonly requires two keys:
- `model`: where we specify the model we want to use to generate the embedding
- `input`: the input that we want to embed, it can be a single `string` or an `array` of strings

The response will contain an object with the `data` containing an array of objects, each object will contain the array of points for our vector inside the `embedding` key.

## Vector Databases
Since each `embedding` we get from our calls is an array of `1536` coordinates in it, it is clear that we need a way to store the information somewhere. That's why we have many Vector Database solutions at our disposal.

Vector Databases, instead of the more common relational ones that rely on retrieving the exact row stored, are leveraging algorithms that will let them quickly search and find the vector most similar to our query. 

Thanks to them we can let our user interact **only** with our own content and we have complete control over our data. On top of that we can reduce API calls and token usage, summarize and store chat histories and reduce the hallucinations that commonly AI has.