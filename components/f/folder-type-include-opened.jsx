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
		"content": `<style>.dofajcbwg {
  fill: var(--svg-color--c5c5c5, #c5c5c5);
  d: path("M25.9 8.9H14.15a1.3 1.3 0 0 0-1.31 1.31V28.6a1.3 1.3 0 0 0 1.3 1.31H28.6a1.3 1.3 0 0 0 1.31-1.31V12.54Zm.39 2.13l1.25 1.15h-1.25ZM14.15 28.6V10.2h10.83v3.28h3.6v15.1Z");
}

.e8o0d5k6t {
  fill: var(--svg-color--c5c5c5, #c5c5c5);
  d: path("m16.4 26.23l5.57-5.58l-5.58-5.58v3.5H8.97v4.17h7.42z");
}

.fz_4iyxbo {
  fill: var(--svg-color--9b9b9b, #9b9b9b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.nq599h9lk {
  fill: var(--svg-color--9b9b9b, #9b9b9b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.ughl1jb9d {
  fill: var(--svg-color--gray, gray);
  d: path("M14.13 10.21V28.6h14.45V13.5h-3.6v-3.3Zm12.15.81v1.16h1.26z");
}
</style><path class="fz_4iyxbo"/><path class="nq599h9lk"/><path class="ughl1jb9d"/><path class="dofajcbwg"/><path class="e8o0d5k6t"/>`,
		"fallback": "vscode-icons:folder-type-include-opened",
	});
}

export default Component;
