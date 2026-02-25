## Answers to Questions

### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

getElementById grabs a single element by its unique ID, while getElementsByClassName returns a live collection of all elements with a given class. 
querySelector finds the first element that matches any CSS selector, and querySelectorAll returns a static list of all matching elements.


### 2. How do you create and insert a new element into the DOM?

A new element is created with document.createElement, then its content or attributes are set, and finally it’s inserted into the DOM using methods like appendChild or append. 


### 3. What is Event Bubbling? And how does it work?

Event Bubbling is a mechanism in JavaScript where an event triggered on a child element propagates upward through its parent elements in the DOM. It starts at the target element, then moves step by step to its ancestors until it reaches the root. 


### 4. What is Event Delegation in JavaScript? Why is it useful?

Event Delegation is a technique where instead of attaching event listeners to many child elements, a single listener is added to their parent. Thanks to event bubbling, events triggered on children bubble up to the parent, and the parent’s listener can detect which child was the source using event.target.


### 5. What is the difference between preventDefault() and stopPropagation() methods?

preventDefault() stops the browser’s default action for an event (like preventing a form from submitting or a link from navigating).

stopPropagation() stops the event from bubbling up or capturing down through the DOM, meaning parent or ancestor elements won’t receive the event.