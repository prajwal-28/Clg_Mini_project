# Educational Demo: Stored Cross-Site Scripting (XSS)

A premium, interactive web application designed to demonstrate the mechanics of a **Stored Cross-Site Scripting (XSS)** vulnerability alongside its remediation. Built using vanilla web technologies, this project uses a standard blog comment section to practically illustrate how user input can execute malicious scripts on client browsers.

![Educational Purpose Only](https://img.shields.io/badge/Purpose-Educational-blue.svg)
![Vanilla JS](https://img.shields.io/badge/Tech_Stack-Vanilla_JS-yellow)
![HTML/CSS](https://img.shields.io/badge/UI-Modern_CSS-purple)

## 📌 Features
- **Vulnerable Mode**: Demonstrates the classic XSS flaw using `innerHTML` rendering.
- **Secure Mode**: Shows remediation using the safe `textContent` alternative.
- **Persistent Data**: Simulates database storage directly within the browser using Local Storage (to demonstrate the "Stored" aspect of the attack).
- **Modern UI**: Constructed using glassmorphism, responsive grid layouts, and custom CSS effects for a premium presentation.

---

## 🎯 Educational Motivation
This project is built strictly for **educational purposes and academic demonstration**. 
Cross-Site Scripting occurs when an application receives input from a user and executes it within the browser without proper sanitation. It is considered one of the most widespread and critical security vulnerabilities on the internet. This tool allows students and developers to visualize how payloads are executed and how to effectively securely render user data.

---

## 🚀 How to Run Locally

Since this application utilizes the browser's native `localStorage` API to simulate persistent backend data, there are no dependencies to install or complex server configurations.

1. **Clone or Download the Repository** (or navigate to `d:\miniProject`).
2. Double-click the `index.html` file to open it directly in any modern browser (Chrome, Firefox, Safari).

---

## 🦠 Demonstrating the Vulnerability

By default, the application runs in **Vulnerable Mode**. This means it evaluates inputted HTML natively using `element.innerHTML = comment`. 

### Testing Payloads
Copy and paste the following payloads into the comment box and click **Post Comment**:

**1. The Classic Alert Execution**
```html
<img src="x" onerror="alert('Persistent XSS Attack Executed!')">
```
*(Note: Modern browsers block direct `<script>` insertions via `innerHTML` for safety, making this dummy image technique the standard approach to trigger an execution.)*

**2. DOM manipulation and Defacement**
```html
<h1 style="color: red; animation: pulse 1s infinite">Your Blog is Hacked!</h1>
```

**Testing the "Stored" Aspect:**
Once a payload is injected, refresh the page. You will notice the scripts execute *automatically upon page load*. This perfectly simulates what an innocent user experiences when visiting a compromised page fed by a poisoned database.

---

## 🛡️ Remediation & The Fix

At the top of the interface, use the **Security Toggle** to switch the site to **Secure Mode**.

**What changes in the code?**
The rendering logic switches from using `innerHTML` to `textContent`.

- **Vulnerable:** `commentBubble.innerHTML = comment;` (Evaluates tags natively)
- **Secure:** `commentBubble.textContent = comment;` (Treats tags as raw literal text)

When you refresh or post a new payload in Secure Mode, the browser will safely print out the raw HTML text onto the screen rather than processing or executing it.


