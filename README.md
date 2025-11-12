- 📁 Create a repo named `goit-react-hw-02.`

- 🔗 Two links must be included in the homework submission: a GitHub link to your source files and a [Vercel](https://vercel.com/) link to the live page. **The live page will not be checked by AI**

- 🛠️ The project must be created using [Vite](https://vite.dev/). It will not be checked by AI.

- 🖥️ There should be no errors or warnings in the console when the task code is run. **Will not be checked by AI.**

- 📂 For each React component, create a folder for the component in the `src/components` directory. Each folder should contain the component's JSX file and its style file. The component file name must have the `.jsx` extension, and the style file name must have the `.module.css` extension (if a style file exists).

- 🚀 Components must be exported using default export (`export default`).

- ✨ JS code must be clean and understandable. Prettier should be used for this.

- 🎨 Style files must be created with **CSS modules**. **Styling is not mandatory.**

## 💬 Feedback Widget

Develop a simple application to collect feedback for **Sip Happens Café.** Pay attention to the steps below and the component structure.

![Sip Happens Café Gif](./src/assets/images/readme-images/assignment-video-1.gif)

The application must show the number of feedbacks collected for each category: **good**, **neutral**, **bad**. Additionally, these feedback statistics must be preserved when the page is refreshed.

## 🧱 Components

In this project, the interface is divided into components. Your task is to translate this interface into code. Each component is identified by a frame of its own color and must be coded accordingly.

![Sip Happens Café Components](./src/assets/images/readme-images/assignment-image-1.png)

As you can see, all components are rendered inside the `App` component.

**Café Name**

```text
Sip Happens Café
```

**Description Text**

```text
Please leave your feedback about our service by selecting one of the options below.
```

## 1️⃣ Step 1

In the `App` component, create a state to store the feedback types. This state should be an object with properties corresponding to the feedback categories, as shown below:

```json
{
  "good": 0,
  "neutral": 0,
  "bad": 0
}
```

Define the `Feedback` and `Options` components and use them within `App` to display the options and feedback. Pass the necessary values to them via props.

At the end of this step, the application's interface will look like this. There may still be missing elements in some components; you will complete these in the following steps.

![Sip Happens Café Step 1](./src/assets/images/readme-images/assignment-image-2.png)

## 2️⃣ Step 2

Add a state manager to change the `App` component's state when the buttons in the `Options` component are clicked.

Define a function named `updateFeedback(feedbackType)`. This function will take one parameter - a string representing the feedback type, which will be the corresponding property name in the state (i.e., `"good"`, `"bad"`, or `"neutral"`).

```jsx
const updateFeedback = (feedbackType) => {
  // Use the setter here to update the state
};
```

Pass the `updateFeedback` function to the Options component as a prop and call it when the buttons are clicked, passing the feedback type (i.e., `"good"`, `"bad"`, or `"neutral"`) as an argument.

After this step, the interface will update when the buttons in the Options component are clicked.

![Sip Happens Café Gif](./src/assets/images/readme-images/assignment-video-2.gif)

## 3️⃣ Step 3

Ensure the `Feedback` component renders only after at least one piece of feedback has been received. The total number of feedback items will be the sum of all feedback categories, as shown below:

```jsx
const totalFeedback = good + neutral + bad;
```

Since the feedback state is stored in the `App` component, it is best to perform the `totalFeedback` calculation in this component. Pass this calculated value as a prop to other components and also use it for conditional rendering in the `App` component. If there is no feedback, direct this state to the `Notification` component and display an empty feedback message. You will need to use conditional rendering in the `App` component to achieve this.

![Sip Happens Café Gif](./src/assets/images/readme-images/assignment-video-3.gif)

## 4️⃣ Step 4

Add a **Reset** button to the `Options` component to reset the collected feedback. When this button is clicked, the state managing the feedback should be reset. The **Reset** button should only be visible when at least one piece of feedback has been received, just like the `Feedback` component. To accomplish this, use the `totalFeedback` value previously calculated in the `App` component for conditional rendering. Pass this value as a prop to the `Options` component to control the button's visibility.

![Sip Happens Café Gif](./src/assets/images/readme-images/assignment-video-4.gif)

## 5️⃣ Step 5

Extend the application's functionality to display more statistics about the collected feedback in the interface. Add the total count of feedback collected from all categories and the percentage of positive feedback. These are easily calculable values that do not require you to save them in the state. Pass these calculations to the relevant components via props. You can calculate the total feedback count as a simple sum of all states:

```jsx
const totalFeedback = good + neutral + bad;
```

You can use the following formula to calculate the percentage of positive feedback:

```jsx
Math.round((good / totalFeedback) * 100);
```

At this point, there is no need to create an additional property in the state for values like `totalFeedback` and `positiveFeedback`, as this data can be easily calculated from the existing state. This approach optimizes memory and resource usage while preventing synchronization errors. After this step, the application interface will be complete.

![Sip Happens Café Gif](./src/assets/images/readme-images/assignment-video-5.gif)

## 6️⃣ Step 6

💾 Store the state in local storage to ensure feedback statistics are preserved on page refresh. Use effects and local storage to save the state when it changes, and initialize the state when the page loads by reading the stored data and writing it to the state. If no data is found in local storage, initialize the state with zero values.
