Now that we have a React.js project, it's time to set it up with RTK:
```sh
npm i @reduxjs/toolkit react-redux
```
Now that we have the right tools, it's time to create the store for the application. Create a `scr/store/index.js` file and create it like so:
```js
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
  reducer: {},
});

export { store }
```
Now that the store is configured, we need to use it inside our application with the help of `react-redux`. Open the `main.jsx` file and transform it like so:
```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// Redux
import { store } from "./store";
import { Provider } from "react-redux";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
```
Thanks to the `react-redux` library we are able to leverage the Context API of React.js and connect the `store` to it.

Now you have your store connected to the entire application but in order to move on you have to create a **slice**.

## What's a Slice?
A `slice` is just a part of your store that has a reason to exist, in order to better handle all the actions involved in the update and modifications of your `store` you generally create a new slice.

The slice is what keeps everything happening in the application without the need to query the database, if you need to get some information from the database, you can leverage the RTK Query module.

The first thing to do when you want to create a slice is to `import` the `createSlice` function from the toolkit. Next, you want to create that slice giving it a `name`, an `initialState`, and some `reducers`:
```js
import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: null,
  reducers: {
	  addUser: () => {},
	  removeUser: () => {},
  },
});
```
As you can see, inside the `reducers` we define some functions that basically represent the actions we want to execute inside our slice.