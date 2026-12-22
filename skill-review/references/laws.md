# The 30 laws of UX, in 5 categories

Use this file with `review.md`. For each law: what to check on the screen,
and the usual fix. Give each law a score from 1 to 5, or `n/a` when it does
not apply to the screen. The descriptions are short summaries in our own
words. Source at the end.

## 1. Choices and decisions

| Law | Check | Usual fix |
| --- | --- | --- |
| Hick's Law | How many choices does the user see at one time? | Remove choices, or split them into steps. |
| Choice Overload | Are there so many options that the user stops? | Recommend one option. Filter or group the rest. |
| Occam's Razor | Is there an element that does nothing for the task? | Remove it. The simplest screen that works wins. |
| Pareto Principle | Do the few most used actions get the most space? | Put the top actions first. Move rare ones to menus. |
| Tesler's Law | Does the user do work that the system can do? | Move the complexity into the system: defaults, auto-fill. |

## 2. Memory and attention

| Law | Check | Usual fix |
| --- | --- | --- |
| Miller's Law | How many items must the user keep in mind? | Groups of about 5 to 7. Do not use it as a hard limit. |
| Chunking | Is long content one block, or easy-to-scan pieces? | Split into short groups with headings. |
| Working Memory | Must the user remember data from another screen? | Show the data where it is needed. |
| Cognitive Load | Is there more to read and decide than the task needs? | Remove, hide (progressive disclosure) or automate. |
| Selective Attention | Does the important item compete with noise? | Remove decoration. Do not style content like ads. |
| Serial Position Effect | Are the key items first or last in lists and nav? | Put the most important items at the start and the end. |
| Von Restorff Effect | Does the one important item stand out? Do too many? | Make one item different. Keep the others calm. |
| Zeigarnik Effect | Does the user see what is still not done? | Show progress and the open steps. |

## 3. Perception and layout

| Law | Check | Usual fix |
| --- | --- | --- |
| Law of Proximity | Are related items close and other items apart? | Fix the spacing. Space shows the groups. |
| Law of Common Region | Do groups have a clear area when space is not enough? | Use a section or a background. Not a card for every item. |
| Law of Similarity | Do items that act the same look the same? | Use one style for each type of item. |
| Law of Uniform Connectedness | Are connected steps or items shown as connected? | Use a line, a stepper or a shared container. |
| Law of Prägnanz | Is the layout easy to read at a glance? | Use simple shapes and a clear grid. |
| Aesthetic-Usability Effect | Does a nice look hide a real problem? | Test the task, not the look. Fix the task first. |

## 4. Expectations

| Law | Check | Usual fix |
| --- | --- | --- |
| Jakob's Law | Do nav, forms and icons work like on other sites? | Use common patterns and the components of the library. |
| Mental Model | Do labels and structure match how users think? | Use the words and order of the users, not of the code. |
| Paradox of the Active User | Does the screen need a manual or a long tour? | Make it work without reading. Help in context. |
| Postel's Law | Does the form reject input that it could accept? | Accept many formats. Show clear output. |
| Cognitive Bias | Does the design push users with tricks? | Remove dark patterns. Use honest defaults. |

## 5. Interaction and time

| Law | Check | Usual fix |
| --- | --- | --- |
| Fitts's Law | Are targets big enough and near the hand or cursor? | Min 44 by 44 px touch targets. Main action near the content. |
| Doherty Threshold | Does the UI answer in less than about 400 ms? | Show feedback at once: skeleton, spinner, optimistic update. |
| Goal-Gradient Effect | Does the user see how close the goal is? | Show steps and progress. |
| Flow | Do interruptions break the task? | Remove extra dialogs. Keep the user in the task. |
| Parkinson's Law | Do tasks take longer than they need? | Use defaults and auto-fill to make tasks shorter. |
| Peak-End Rule | Are the best moment and the end of the task good? | Make success and the last step clear and pleasant. |

## Category score

The category score is the average of its laws, without `n/a`. The site score
is the average of the five category scores.

Source: Laws of UX by Jon Yablonski, https://lawsofux.com
