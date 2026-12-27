# Sea Shanty animation

Keep each new ten-second part in its own file. For example, part-11-title.js defines function part11(s) for 100 through 110 seconds. Use absolute song time. Update duration in film.json and run node build.js from the project folder before checks. The launcher also runs it automatically.

Edit the numbered source directly. Keep reusable drawings in shared.js. The older Parts 2–6 share the original continuous choreography. Part 7 opens on its handoff from that timeline.

The generated film.js is only a script index and time dispatcher. Keep it small. The renderer needs the src folder alongside it.