# bga-chat-filter-bypass
A Tampermonkey script that replaces spaces with U+2005 characters in BGA chat messages to bypass its braindead filter

## About

Like many people (see https://boardgamearena.com/bug?id=9903), I am annoyed
by BoardGameArena's aggressive and imprecise chat filter. It flags many
words and phrases that are not offensive, especially for non-English
languages. I play mostly with friends, and they're not going to be offended
by what I have to say.

Fortunately, the filter's lack of sophistication works against it.  It
checks for a space or beginning/end of line before and after a word when
comparing it to the bad words list, which means you can easily get around it
by "using quotes," for example.  You can also get around it by using
whitespace characters other than space (ASCII 32, unicode U+0020).  For
example, unicode U+2005, the Four-Per-Em Space, looks nearly identical to a
regular space and bypasses the filter.

This script automates the process by replacing spaces with U+2005 in the
chat input field as you type.

## Limitations

Because this script replaces spaces, chat messages that consist entirely of
a single word from the bad word list will still get flagged.

## Use

I developed and tested this script using Tampermonkey on Firefox, but it
ought to work on any of the related user script manager plugins for various
browsers:

* [Tampermonkey](https://www.tampermonkey.net/)

* [Greasemonkey](https://www.greasespot.net/)

* [Violentmonkey](https://violentmonkey.github.io/)

## To the BGA Admins

Sorry if this script bothers you.  I really do love your platform (and have
developed a game for you as a volunteer).  But the chat filter is really bad
and it seems like you have no interest in making any changes at the moment. 
I'd love to see you make changes that would break this script (and make it
not needed).
