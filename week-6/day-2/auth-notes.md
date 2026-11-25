# Week 6 Day 2 — Auth notes

Write 1–2 sentences for each, in your own words. **No keys in this file**: it gets pushed.

## API key

An API key is a unique identifier used to authenticate requests to an API. It ensures that only authorized users or applications can access the API.


## OAuth

What is it for? (Think: "Sign in with Google" on another website.)

OAuth is a protocol that allows users to grant third-party applications limited access to their resources without sharing their credentials. For example, "Sign in with Google" uses OAuth to authenticate users.


## JWT

What is it for? (Think: the wristband you get after showing your ID at the door.)

A JWT (JSON Web Token) is a compact, secure way to represent user information between parties. It acts like a wristband at an event, proving your identity after you log in.


## Where did my key live today?

Which file, and why doesn't it get pushed?

he key lived in `config.js`. This file is listed in `.gitignore` to ensure it doesn't get pushed to the repository, protecting sensitive information.


## Could I put this page on GitHub Pages? Why not?

No, you shouldn't put this page on GitHub Pages because it could expose sensitive information or instructions that might lead to security risks, even if the key itself is not included.
