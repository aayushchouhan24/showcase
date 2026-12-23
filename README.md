# Showcase

All my projects on one page: open one and it runs right there. Vite, plain JavaScript.

**Live: [projects.aayushchouhan.in](https://projects.aayushchouhan.in)** · also inside my [portfolio](https://github.com/aayushchouhan24/portfolio), behind the nether gate.

```
npm install
npm run dev
```

- `src/projects.js`: the list. A project is one entry; its picture is `public/shots/<id>.webp`.
- `public/readme`, `public/npmpage`: pages for projects that cannot be framed. `python tools/npmpages.py .` makes the npm ones.
- A push to `main` puts it online through Vercel.
- The portfolio carries a built copy: run `node tools/projects.mjs` there after a change here.
