A **Blob** (Binary Large Object)  represents raw binary data. It’s often used for handling **files, media, and streamed content** in web applications.

Is an **immutable** data object that can hold any binary data (text, images, audio or video for example) and are data efficiently (that's why we prefer them over `base64`).

## Know the `type` of a Blob
In order to know the type of the data it holds, we can check the `.type` property.

## Create a temporary URL
Let's say you receive an audio file in a Blob, you can convert it into a temporary URL and use it on the fly with the `<audio>` element with `URL.createObjectURL`.

Once you have such URL, you can even create a downloadable link or insert in the `src` attribute of your `audio`.