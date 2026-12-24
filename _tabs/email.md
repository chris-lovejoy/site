---
layout: page
icon: fas fa-inbox
order: 8
title: Email
permalink: email
redirect_from: 
image: 
---


## Subscribe to my personal mailing list to receive updates when I release resources, share projects and announce events.

<!-- Subscribe to my personal mailing list to receive updates when I release resources, share projects and announce events. -->

I send an occasional email, usually when I've published something new.

I'll never share your email with anyone and you can unsubscribe at any time.


<form
  action="https://buttondown.com/api/emails/embed-subscribe/chris-lovejoy"
  method="post"
  target="popupwindow" 
  onsubmit="window.open('https://buttondown.com/chris-lovejoy', 'popupwindow')"
  class="embeddable-buttondown-form"
  style="
    text-align: center;
    max-width: 400px;
    margin: 2.5rem auto;
    padding: 2rem;
    border-radius: 12px;
    background-color: var(--sidebar-bg);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.08);
    border: 1px solid var(--btn-border-color);
  "
>
  <label 
    for="bd-email" 
    style="
      display: block;
      margin-bottom: 1rem;
      font-weight: 600;
      font-size: 1.1rem;
      color: var(--heading-color);
    "
  >
    Enter your email to receive updates
  </label>
  
  <input 
    type="email" 
    name="email" 
    id="bd-email"
    placeholder="you@example.com"
    style="
      width: 100%;
      padding: 0.75rem 1rem;
      margin-bottom: 1.25rem;
      border: 1px solid var(--btn-border-color);
      border-radius: 6px;
      font-size: 1rem;
      background-color: var(--main-bg);
      color: var(--text-color);
      transition: all 0.2s ease;
    "
    onFocus="this.style.borderColor='#0d6efd'; this.style.boxShadow='0 0 0 3px rgba(13, 110, 253, 0.25)'"
    onBlur="this.style.borderColor='var(--btn-border-color)'; this.style.boxShadow='none'"
  />
  
  <input type="hidden" name="tag" value="From-Signup-Page" />
  <input 
    type="submit" 
    value="Subscribe"
    style="
      background-color: #0d6efd;
      color: #ffffff;
      border: none;
      padding: 0.75rem 2rem;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 500;
      font-size: 1rem;
      transition: all 0.2s ease;
      width: 100%;
    "
    onmouseover="this.style.filter='brightness(90%)'"
    onmouseout="this.style.filter='brightness(100%)'"
  />
</form>

