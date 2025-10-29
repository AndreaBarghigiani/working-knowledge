Let's discover how to setup a standard API call with parameters. 

First and foremost we need to create a new file where we configure our calls, in my projects I like to use the `store/slices` folder because at the end of the day Readux treat the API calls like any other slice in the store.

Let's use the [OpenWeeather API](https://openweathermap.org/price) for this exercise. We will be using the **One Call API** available for free, but requires an API key. So if you do not own one, go ahead and create a free account.

Now that you have a key and that you've stored it into your `.env` file, let's work on the `weatherApiSlice.js` and import in it the base `createApi` and `fetchBaseQuery`.
```js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
```
In case you're using it with React.js **make sure** to take those functions from the `react` folder, otherwise the custom Hook that we will use will not be auto-generated.

Once we have them at our disposal it's time to *create* our API specifying the name that will represent the data in the Redux store (`reducerPath`), the `baseQuery` where all our calls will start from and a list of `endpoints`.
```js
const weatherApi = createApi({
	reducerPath: "weather",
	baseQuery: fetchBaseQuery({
		baseUrl: "http://the-base.url"
	}),
	endpoints: (builder) => {
		first: () => {}
	}
})
```