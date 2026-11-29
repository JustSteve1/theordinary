# UX

Front-end screens live here, apart from scoring, the warehouse, and the database.

Each screen starts as a static HTML file in this folder. The React copy is in `src/ux` and only receives text and button handlers. Microphone, the three-minute clock, and saving stay in `src/features` and `src/platform`.

| Screen | HTML | React |
| --- | --- | --- |
| Live check-in | `the-ordinary-live-checkin.html` | `src/ux/live-checkin.tsx` |

The clock on the live check-in starts when listening starts, and counts down from three minutes.
