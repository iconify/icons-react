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
		"content": `<style>.f7bt9rbpa {
  fill: var(--svg-color--f5de19, #f5de19);
  d: path("M9.9 19.04a2 2 0 0 0 1.3-.43a2 2 0 0 0 .68-1.13a13 13 0 0 0 .18-2.45q0-1.74.06-2.3a4 4 0 0 1 .35-1.4a3 3 0 0 1 .63-.84a3 3 0 0 1 .96-.48a6 6 0 0 1 1.29-.1h.58v1.63h-.32a2 2 0 0 0-1.44.39a3 3 0 0 0-.35 1.74a30 30 0 0 1-.12 3.45a4 4 0 0 1-.64 1.71a4 4 0 0 1-1.42 1.07a3.2 3.2 0 0 1 1.66 1.46a7.4 7.4 0 0 1 .52 3.22q0 2.02.04 2.41a1.5 1.5 0 0 0 .42.98a2.2 2.2 0 0 0 1.33.29h.32v1.64h-.58a5 5 0 0 1-1.48-.17a2.5 2.5 0 0 1-1.1-.78a3 3 0 0 1-.57-1.35a20 20 0 0 1-.14-2.7a14 14 0 0 0-.18-2.6a2 2 0 0 0-.67-1.13a2 2 0 0 0-1.31-.43Zm20 1.7a2 2 0 0 0-1.3.43a2 2 0 0 0-.68 1.14a14 14 0 0 0-.18 2.59a20 20 0 0 1-.14 2.7a3 3 0 0 1-.57 1.35a2.5 2.5 0 0 1-1.1.78a5 5 0 0 1-1.48.16h-.59v-1.63h.33a2.2 2.2 0 0 0 1.33-.28a1.5 1.5 0 0 0 .42-1q.04-.38.04-2.4a7.4 7.4 0 0 1 .52-3.23a3.2 3.2 0 0 1 1.66-1.46a4 4 0 0 1-1.42-1.07a4 4 0 0 1-.64-1.71a30 30 0 0 1-.11-3.45a3 3 0 0 0-.36-1.74a2 2 0 0 0-1.44-.39h-.32V9.9h.59a6 6 0 0 1 1.28.1a3 3 0 0 1 .96.48a3 3 0 0 1 .63.85a4 4 0 0 1 .35 1.4q.05.55.06 2.28a13 13 0 0 0 .18 2.46a2 2 0 0 0 .67 1.13a2 2 0 0 0 1.31.44Z");
}

.o70j9vb_m {
  fill: var(--svg-color--dbd27b, #dbd27b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.vqhwbbbhi {
  fill: var(--svg-color--dbd27b, #dbd27b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="o70j9vb_m"/><path class="vqhwbbbhi"/><path class="f7bt9rbpa"/>`,
		"fallback": "vscode-icons:folder-type-json-opened",
	});
}

export default Component;
