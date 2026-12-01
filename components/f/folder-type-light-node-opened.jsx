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
		"content": `<style>.re2qefb-g {
  fill: var(--svg-color--83cd29, #83cd29);
  fill-rule: evenodd;
  d: path("M19.4 8.9A10.5 10.5 0 1 1 8.9 19.4A10.5 10.5 0 0 1 19.4 8.9");
}

.sawt_g-bm {
  fill: var(--svg-color--b1db7b, #b1db7b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.snxybcc5o {
  fill: var(--svg-color--fff, #fff);
  d: path("M19.4 29.9a1.6 1.6 0 0 1-.8-.22l-2.58-1.52c-.38-.21-.2-.29-.07-.33a5 5 0 0 0 1.17-.53a.2.2 0 0 1 .19.02l1.97 1.17a.3.3 0 0 0 .24 0l7.7-4.44a.2.2 0 0 0 .12-.21v-8.88a.3.3 0 0 0-.12-.22l-7.7-4.43a.2.2 0 0 0-.23 0l-7.7 4.44a.3.3 0 0 0-.12.2v8.89a.2.2 0 0 0 .12.2l2.11 1.22c1.14.57 1.84-.1 1.84-.78v-8.77a.22.22 0 0 1 .23-.22h.97a.22.22 0 0 1 .23.22v8.77a2.13 2.13 0 0 1-2.28 2.4a3.3 3.3 0 0 1-1.77-.48l-2.02-1.16a1.6 1.6 0 0 1-.8-1.4v-8.88a1.6 1.6 0 0 1 .8-1.4l7.7-4.45a1.7 1.7 0 0 1 1.62 0l7.68 4.44a1.6 1.6 0 0 1 .8 1.4v8.88a1.6 1.6 0 0 1-.8 1.4l-7.7 4.45a1.6 1.6 0 0 1-.8.22m2.62-6.2c2.43 0 3.83-.95 3.83-2.63s-1.12-2.1-3.49-2.42c-2.39-.31-2.63-.48-2.63-1.04c0-.46.2-1.08 1.98-1.08c1.58 0 2.16.34 2.4 1.41a.2.2 0 0 0 .21.17h1a.22.22 0 0 0 .22-.24c-.15-1.83-1.37-2.69-3.84-2.69c-2.19 0-3.5.93-3.5 2.48c0 1.68 1.3 2.15 3.41 2.36c2.52.25 2.72.61 2.72 1.11c0 .86-.7 1.23-2.31 1.23c-2.04 0-2.49-.51-2.64-1.53a.2.2 0 0 0-.22-.18h-1a.2.2 0 0 0-.22.22c0 1.3.7 2.84 4.07 2.84Z");
}

.uzj7bbcpr {
  fill: var(--svg-color--b1db7b, #b1db7b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="uzj7bbcpr"/><path class="sawt_g-bm"/><path class="re2qefb-g"/><path class="snxybcc5o"/>`,
		"fallback": "vscode-icons:folder-type-light-node-opened",
	});
}

export default Component;
