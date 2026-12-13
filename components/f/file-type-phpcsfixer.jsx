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
		"content": `<style>.i3qxflb9q {
  stop-color: var(--svg-color--6b5a50, #6b5a50);
}

.k2dl6wkoe {
  fill: var(--svg-color--fff, #fff);
  d: path("M20.32 11.52a1.5 1.5 0 1 1-.44-1.06a1.5 1.5 0 0 1 .44 1.06");
}

.nnz_yf_sw {
  stop-color: var(--svg-color--625953, #625953);
}

.qkyc4wv0z {
  d: path("M19.66 20.75c.01-.02 2.27-3.48 1.33-4.94c.13.26-3.24 2.24-4.35 2.79c.08-.05 4.94-2.9 4.5-3.68a19 19 0 0 0-4.12 2H17a12 12 0 0 1 3.77-2.02c1.42-1.28 2.82-5.77 2.17-6.96a6 6 0 0 1-2.6.99c.89-.36 2.76-.93 2.43-2.1c0 0-1.52 1-2.27.87c2.6-1.14 2.28-1.3 2.26-1.84c-.06-1.39-1.3-4.4-2.72-3.78c-2.75 1.2-4.47 3.22-2.3 4.26c-1.32-.22-1.7-.75-1.61-.88c-1.85 2.08-3.39 2.34-.47 3.85a3 3 0 0 1-1.95-.9s-5.81 4.96-.78 7.46a5 5 0 0 1-2.1-1.46a3.5 3.5 0 0 0-1.35 1.34c.38.43.39.8 1.14 1.37h-.02a3 3 0 0 1-1.2-1.14c-.12.56.16 1.22 1.2 2.02a2 2 0 0 1-1.3-.7a5 5 0 0 0-.4 2.22a11 11 0 0 1 1.18 1.27a.5.5 0 0 0 .22.26a.6.6 0 0 1-.31-.24c-.2-.3-.76-.6-1.07-1a4 4 0 0 0 1.41 2.63a1 1 0 0 1-.72-.14a2.4 2.4 0 0 0 2.4 2.08h.13c-.17 1.3-.37 4.6.95 5.58c.13.1.59.02.52-.1c-.68-1.19-.86-2.01-.68-5.52l.27-.03c4.37-1.06 6.04-2.79 6.46-3.56m-3.8 1.8h-.04c1.84-1.07 2.47-1.67 3.3-2.15h.02a14 14 0 0 1-3.3 2.15m4.8-4.75h.04a18 18 0 0 1-2.95 1.9h-.02c1.41-.83 1.99-1.46 2.95-1.9m-1.76 2.3l.02-.03a12 12 0 0 1-3.44 1.83c1.8-.66 2.14-1.31 3.43-1.84m-8.2-5.04h.06c.48.41.58.96 1.85 1.45c-1.22-.35-1.86-.96-1.87-1.45Zm-1.3 5.7h.04l.02.03a5.5 5.5 0 0 0 1.58 1.72l-.02.01a2.7 2.7 0 0 1-1.6-1.74m1.9 3.2l-.12-.07a1.8 1.8 0 0 1-1.23-1.24H10c.32.6.64.72 1.27 1.22l.07.05Z");
}

.rvyvc2d7c {
  stop-color: var(--svg-color--ccb37e, #ccb37e);
}

.u13r9vi3p {
  stop-color: var(--svg-color--97684e, #97684e);
}

.u26ba5ftz {
  stop-color: var(--svg-color--bc9b84, #bc9b84);
}

.x6rxrx7tr {
  stop-color: var(--svg-color--916045, #916045);
}

.yhdw6ibmw {
  stop-color: var(--svg-color--bb9984, #bb9984);
}

.z4ce4qb3o {
  stop-color: var(--svg-color--9f7359, #9f7359);
}
</style><defs><linearGradient id="SVGXqAdlc9w" x1="11.81" x2="19.3" y1="29.63" y2="1.67" gradientUnits="userSpaceOnUse"><stop offset=".16" class="rvyvc2d7c"/><stop offset=".24" class="u26ba5ftz"/><stop offset=".35" class="yhdw6ibmw"/><stop offset=".45" class="z4ce4qb3o"/><stop offset=".51" class="u13r9vi3p"/><stop offset=".82" class="x6rxrx7tr"/><stop offset=".85" class="i3qxflb9q"/><stop offset=".93" class="nnz_yf_sw"/></linearGradient></defs><path fill="url(#SVGXqAdlc9w)" class="qkyc4wv0z"/><path id="SVGlSZGKbOo" class="k2dl6wkoe"/><use x="-3.27" href="#SVGlSZGKbOo"/>`,
		"fallback": "vscode-icons:file-type-phpcsfixer",
	});
}

export default Component;
