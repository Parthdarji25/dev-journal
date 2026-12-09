---
title: Phase 1 — Setup & How the Web Works
updated: '2026-12-08'
---

**Goal:** understand how websites work and set up a professional development environment.

> [!TIP]
> Read one section, say it back in your own words, then try it on your computer. Finish with the [setup checklist](#setup-checklist).

## Concepts to master

| # | Topic | You are done when you can... |
|---|---|---|
| 1 | Internet, client, server, DNS, HTTP | explain them to a friend |
| 2 | Typing a URL | list the steps in order |
| 3 | Browser rendering | draw the pipeline from memory |
| 4 | HTML, CSS, JavaScript | say which one does what |
| 5 | VS Code and terminal | create and open a project without a mouse |
| 6 | Git and GitHub | commit, branch and open a pull request |
| 7 | DevTools | find an error and a slow request |
| 8 | Node.js and npm | install a package and run a script |

## Mastery prompt

```text
I am a complete beginner and I want to become an advanced frontend
engineer using JavaScript, TypeScript, React.js and Next.js.
Before teaching code, explain:
- How the internet works: clients, servers, DNS, HTTP, HTTPS.
- Exactly what happens when I type a URL and press Enter.
- How a browser renders a page: HTML parsing, DOM, CSSOM,
  render tree, layout, paint, composite.
- The role of HTML, CSS and JavaScript.
- How to set up VS Code with the right extensions.
- Terminal basics.
- Git and GitHub: init, add, commit, push, branches, pull requests.
- DevTools: Elements, Console, Network, Sources, Application,
  Performance.
- What Node.js and npm are and why frontend developers need them.
Use simple analogies, then go deeper.
Give me setup tasks and check that I completed each one before
moving on.
```

The rest of this page answers the prompt.

## 1. How the internet works

**Analogy:** a restaurant. You (the **client**) order. The kitchen (the **server**) prepares the food. The waiter and the rules for ordering are **HTTP**.

```text
  CLIENT                                   SERVER
  (your browser)                           (a computer that
                                            stores the site)
       |  ---- request: "send /about" ---->      |
       |  <--- response: "200 OK" + page --      |
```

**Going deeper:** the internet is a worldwide network of connected computers. Data is split into small **packets**, which travel through routers and are put back together at the other end. The **web** is one service that runs on the internet.

### DNS: the phone book

Computers find each other by **IP address** (such as `93.184.215.14`). People remember names. **DNS** turns a name into an address.

```text
 "What is the IP of example.com?"

 Browser cache -> OS cache -> DNS resolver
                                  |
                                  |-> Root server   ("ask .com")
                                  |-> .com server   ("ask example.com's")
                                  |-> Authoritative ("here is the IP")
```

The search stops as soon as any step already has the answer saved.

### HTTP and HTTPS

| | HTTP | HTTPS |
|---|---|---|
| Analogy | a postcard | a sealed envelope |
| Encrypted | No | Yes, using TLS |
| Default port | 80 | 443 |
| Use it? | Only for local testing | Always for real sites |

HTTPS stops others on the network from reading or changing the data, and checks that you reached the right domain. It does **not** prove the site is honest.

### Request and response

```http
GET /about HTTP/1.1
Host: example.com
Accept: text/html
```

```http
HTTP/1.1 200 OK
Content-Type: text/html

<!doctype html> ...
```

| Method | Meaning |
|---|---|
| `GET` | read data |
| `POST` | create or send data |
| `PUT` / `PATCH` | replace / partly update |
| `DELETE` | remove |

| Status | Meaning | Example |
|---|---|---|
| 2xx | success | `200 OK` |
| 3xx | redirect or use your copy | `301`, `304` |
| 4xx | the request has a problem | `404 Not Found` |
| 5xx | the server failed | `500` |

## 2. What happens when you type a URL

```text
 https://example.com:443/blog?page=2#top
 \___/   \_________/ \_/ \__/ \____/ \_/
 scheme     host     port path query  fragment
```

```text
 1. Press Enter
 2. Browser reads the URL (or searches, if it is not one)
 3. Checks its cache
 4. DNS lookup: name -> IP address
 5. Opens a connection (TCP)
 6. Secures it (TLS handshake, for HTTPS)
 7. Sends the HTTP request
 8. Server builds and sends the response
 9. Browser reads the HTML and requests CSS, JS, images
10. Browser draws the page
```

> [!NOTE]
> Newer sites often use HTTP/3, which replaces steps 5 and 6 with one combined connection called QUIC. The `#fragment` is never sent to the server.

## 3. How a browser renders a page

**Analogy:** building a house. HTML is the list of rooms, CSS is the interior design, and the browser is the builder.

```text
   HTML                         CSS
    |  parse                     |  parse
    v                            v
   DOM  (tree of elements)     CSSOM (tree of styles)
     \                          /
      \                        /
       v                      v
            RENDER TREE        what is visible, with styles
                 |
                 v
              LAYOUT           size and position of each box
                 |
                 v
              PAINT            fill in pixels: text, colour, shadow
                 |
                 v
             COMPOSITE         stack the layers on screen
```

Things that matter in practice:

- **CSS blocks rendering.** The browser waits for it before drawing.
- **A plain `<script>` blocks HTML parsing.** Use `defer` or `type="module"`.
- `display: none` is left out of the render tree. `visibility: hidden` stays and keeps its space.
- Animating `transform` and `opacity` is cheap, because it can usually skip layout and paint. Animating `width` or `top` is more expensive.

## 4. HTML, CSS and JavaScript

| Language | Role | Body analogy |
|---|---|---|
| HTML | structure and meaning | skeleton |
| CSS | appearance and layout | skin and clothes |
| JavaScript | behaviour | muscles and brain |

Save this as `index.html` and open it in your browser:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>My first page</title>
    <style>
      button { padding: 12px; color: white; background: navy; }
    </style>
  </head>
  <body>
    <button>Click me</button>
    <script>
      const button = document.querySelector('button');
      button.addEventListener('click', () => {
        button.textContent = 'You clicked!';
      });
    </script>
  </body>
</html>
```

## 5. VS Code setup

1. Install VS Code from `code.visualstudio.com`.
2. Open the Extensions panel with `Ctrl+Shift+X`.
3. Install these:

| Extension | Why |
|---|---|
| Prettier | formats your code |
| ESLint | finds mistakes in JavaScript and TypeScript |
| Live Server | reloads the page when you save |
| Error Lens | shows errors on the line itself |
| GitLens (optional) | shows who changed what |

4. In Settings, turn on **Format On Save** and set Prettier as the default formatter.

Useful shortcuts: `Ctrl+P` open a file, `Ctrl+Shift+P` run a command, `` Ctrl+` `` open the terminal.

## 6. Terminal basics

**Analogy:** instead of clicking folders, you type instructions.

These work in Git Bash, macOS and Linux. Most also work in PowerShell.

| Command | What it does |
|---|---|
| `pwd` | show where you are |
| `ls` | list files |
| `cd folder` | go into a folder |
| `cd ..` | go up one level |
| `mkdir name` | make a folder |
| `touch file.txt` | make an empty file (not in PowerShell) |
| `code .` | open this folder in VS Code |

`Tab` completes names, the up arrow repeats commands and `Ctrl+C` stops a running program.

> [!NOTE]
> Be careful with `rm`. It deletes without using the Recycle Bin.

## 7. Git and GitHub

**Git** saves snapshots of your project on your computer, like save points in a game. **GitHub** stores a copy online so you can share and collaborate.

```text
 Working folder --add--> Staging --commit--> Local repo --push--> GitHub
 (your edits)            (chosen)            (history)            (online)
        <--------------------------- pull -----------------------------
```

First-time setup:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Your first repository (create an empty one on GitHub first):

```bash
git init
git add index.html
git commit -m "Add first page"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

### Branches and pull requests

A **branch** is a safe copy of the timeline for trying something. A **pull request** asks to merge it, so it can be reviewed first.

```text
 main     o---o-----------o   (merge)
               \         /
 feature        o---o---o     (open pull request here)
```

```bash
git switch -c add-footer      # create a branch and move to it
git add index.html
git commit -m "Add footer"
git push -u origin add-footer # then open the pull request on GitHub
```

> [!TIP]
> Run `git status` whenever you are unsure. Never commit passwords, tokens or `.env` files.

## 8. Browser DevTools

Open with `F12` or `Ctrl+Shift+I`.

| Tab | Use it to | Try this |
|---|---|---|
| Elements | inspect and edit HTML and CSS | change a heading's colour |
| Console | see errors, run JavaScript | type `document.title` |
| Network | watch requests and responses | reload and find the status codes |
| Sources | read code and set breakpoints | pause inside a click handler |
| Application | view cookies and storage | open Local Storage |
| Performance | record what makes a page slow | record a page reload |

Changes made in DevTools disappear when you reload.

## 9. Node.js and npm

**Node.js** runs JavaScript outside the browser. **npm** is its app store for code: it installs packages and runs project scripts.

Frontend developers need them because React, Next.js, TypeScript, Prettier and most build tools run on Node.

Install the **LTS** version from `nodejs.org`, then:

```bash
node -v
npm -v
mkdir hello-node
cd hello-node
npm init -y
npm install dayjs
```

| File or folder | Meaning | Commit it? |
|---|---|---|
| `package.json` | project info, dependencies, scripts | Yes |
| `package-lock.json` | exact installed versions | Yes |
| `node_modules/` | downloaded code | No |

## Setup checklist

Do each task and keep the proof. Paste the proof to your AI tutor and ask it to check before you move on.

| # | Task | Proof |
|---|---|---|
| 1 | Install VS Code and the extensions | names shown in the Extensions panel |
| 2 | Install Git | output of `git --version` |
| 3 | Install Node.js LTS | output of `node -v` and `npm -v` |
| 4 | Make a folder using only the terminal | output of `pwd` and `ls` |
| 5 | Build the `index.html` button page | screenshot after clicking |
| 6 | Push it to GitHub | repository link |
| 7 | Make a branch and merge a pull request | pull request link |
| 8 | Reload a page with Network open | status code and type of the first request |

## Check yourself

Answer aloud before reading the answers.

1. What does DNS do?
2. What is the difference between HTTP and HTTPS?
3. What are the DOM and CSSOM?
4. What is the difference between `git add` and `git commit`?
5. Why is `node_modules` not committed?

### Answers

1. It turns a domain name into an IP address.
2. HTTPS is HTTP encrypted with TLS.
3. Tree forms of the HTML and the CSS that the browser builds.
4. `add` chooses changes. `commit` saves them as a snapshot.
5. It is large and can be recreated with `npm install`.
