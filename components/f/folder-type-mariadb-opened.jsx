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
		"content": `<style>.ba4tqq0hr {
  fill-rule: evenodd;
  d: path("M20.87 19.53c-.26-1.64.6-4.39 1.5-5.86c.03-.04.24-.16.29-.18a6 6 0 0 0 1.73-1.13c.7-.65.74-1.7.45-1.92s-.88-.18-1.65-.08c-.8.1-1.43-.36-2.48-.36c-1.23 0-2.38.82-3.43 2.08c-1.32 1.36-2.42 2.21-4.02 5.2a9.2 9.2 0 0 0-.27 8.23c.07.16.32.1.33-.07c.07-1.16.36-2.31.87-3.36a.18.18 0 0 1 .32.01a8 8 0 0 0 2.63 3.21q.06.04.07.1a9 9 0 0 0 2.65 4.56c.12.11.32-.02.28-.19a9 9 0 0 1-.19-3.51c.41-2.91 1.7-3.82.92-6.73");
}

.fbqxjbcdw {
  fill: var(--svg-color--94604e, #94604e);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.ofey1kb7i {
  fill: var(--svg-color--d1876c, #d1876c);
  stroke-width: var(--svg-stroke-width--0-12px, 0.12px);
}

.p3wtsjg1o {
  fill: var(--svg-color--94604e, #94604e);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.sd08rsbbv {
  d: path("M27.05 13.06c.06-.22.3-.31.46-.15c.43.45 1 1.15 1.22 1.44a7 7 0 0 1 1.12 3.64c.02.43 0 .77-.26 1.15q-.43.52-.98.82a5 5 0 0 1-1.29.47a.34.34 0 0 1-.4-.27l-.17-.72c-.45-1.58-1.57-2.35-3.09-2.96l-.28-.1c-.13-.05-.1-.19.02-.26a4.7 4.7 0 0 1 3.79.27c.1.06.21-.05.12-.14a5 5 0 0 0-1.35-1a.24.24 0 0 1-.05-.4a3.2 3.2 0 0 0 1.14-1.8");
}

.ux9q3zb_o {
  d: path("M30 19.46c-1.83 1.8-3.68 1.88-6.1 1.52a6 6 0 0 1-2.11-.7a.09.09 0 0 0-.13.1c.06.68.13 1.25 0 1.94c-.32 1.53-1.48 4.12-.07 4.29c3.58.42 6.76-1.92 7.95-5.13c.25-.7.39-1.34.45-2.03");
}
</style><path class="p3wtsjg1o"/><path class="fbqxjbcdw"/><g class="ofey1kb7i"><path clip-rule="evenodd" class="ba4tqq0hr"/><path class="ux9q3zb_o"/><path class="sd08rsbbv"/></g>`,
		"fallback": "vscode-icons:folder-type-mariadb-opened",
	});
}

export default Component;
