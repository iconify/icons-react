import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.fxxfeubhe {
  stop-color: var(--svg-color--e5e9c6, #e5e9c6);
}

.j0mpn7nhz {
  d: path("M30 9.56c-2.06-9.6-19.44-10-23.62-1.52c4.46-6.4 18.15-5.85 20.73 1.52Z");
}

.ju6216m1c {
  fill: var(--svg-color--2c087e, #2c087e);
  d: path("M13.26 17.29a4 4 0 0 0-.9-1.51a14 14 0 0 0-1.85-1.58a9 9 0 0 1-2.01-1.78a2 2 0 0 1-.34-1.11a2.2 2.2 0 0 1 .5-1.44a1.6 1.6 0 0 1 1.32-.64a1.7 1.7 0 0 1 1.33.65a4.5 4.5 0 0 1 .78 2.14l.04.22l.28.08a.4.4 0 0 0 .2-.08l.14-.07l.02-.2c0-.08.03-.27.04-.88l.03-1.03l-.06-.9l-.02-.17l-.09-.09a3 3 0 0 0-.96-.73a4 4 0 0 0-1.47-.28a3 3 0 0 0-2.51 1.2a4.6 4.6 0 0 0-.96 2.96a5 5 0 0 0 .28 1.72A6 6 0 0 0 8.1 15.5a14 14 0 0 0 1.82 1.53a7 7 0 0 1 1.75 1.7a3 3 0 0 1 .4 1.46a3 3 0 0 1-.27 1.2a2 2 0 0 1-.72.95a2 2 0 0 1-1.05.34a2 2 0 0 1-1.66-1a4 4 0 0 1-.83-2.3a1 1 0 0 0-.12-.47a.35.35 0 0 0-.64.04a2 2 0 0 0-.1.81a31 31 0 0 1-.11 2.19l-.02.36a1 1 0 0 0 .2.64a2 2 0 0 0 .8.57a5 5 0 0 0 2.14.51a3.5 3.5 0 0 0 2.1-.58a4 4 0 0 0 1.3-1.75a7 7 0 0 0 .47-2.48a6 6 0 0 0-.3-1.93M25.4 8.4l-.15-.07a2 2 0 0 0-.7-.1l-3.57.03l-.06.23l-.04.22a1 1 0 0 0 .14.43l.06.1l.7.12l.55.13a1 1 0 0 1 .24.18l.05.11a21 21 0 0 1-.76 3.75l-.08.43l-.55 2.14q-.43 1.6-.84 3l-.3 1.05l-1.1-3.96l-1.64-5.37a4 4 0 0 1-.24-1.24c.02-.02.13-.1.54-.16a5 5 0 0 1 .7-.05h.1a.45.45 0 0 0 .43-.3l.06-.4l-.03-.12a.5.5 0 0 0-.19-.27l-.1-.03l-1.03-.03a34 34 0 0 0-2.13.05h-.25q-.65-.03-1.3-.03h-.17l-.15.54l.02.12a.7.7 0 0 0 .21.39a1 1 0 0 0 .37.14a3 3 0 0 1 .82.35a3 3 0 0 1 .32.7l2.43 7.94q.6 1.93 1.54 5.42l.05.2l.13.02l.25.05a.5.5 0 0 0 .31-.15l.08-.07l.26-1.12q.4-1.81 1.38-5.17l2.08-7.4a1.4 1.4 0 0 1 .25-.53a2 2 0 0 1 .71-.2a1 1 0 0 0 .4-.14l.1-.05l.05-.14a1 1 0 0 0 .07-.44Z");
}

.orgzuwbgh {
  stop-color: var(--svg-color--1a348f, #1a348f);
}
</style><defs><linearGradient id="SVGJgM7Fe1k" x1="6.38" x2="30" y1="5.78" y2="5.78" gradientUnits="userSpaceOnUse"><stop class="fxxfeubhe"/><stop offset="1" class="orgzuwbgh"/></linearGradient></defs><path class="ju6216m1c"/><use href="#SVG3KCHwuAt" transform="rotate(180 16 16)"/><path id="SVG3KCHwuAt" fill="url(#SVGJgM7Fe1k)" class="j0mpn7nhz"/>`,
		"fallback": "vscode-icons:file-type-light-systemverilog",
	});
}

export default Component;
