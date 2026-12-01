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
		"content": `<style>.jdfdlccud {
  fill: var(--svg-color--1a4d80, #1a4d80);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.jinu8xj_q {
  fill: var(--svg-color--2a6db2, #2a6db2);
  d: path("M20.29 10.96c-4.82 0-4.53 2.1-4.53 2.1l.01 2.15h4.6v.66h-6.42s-3.1-.36-3.1 4.5s2.7 4.7 2.7 4.7h1.6v-2.26s-.09-2.7 2.64-2.7h4.57s2.56.05 2.56-2.47v-4.16s.4-2.52-4.64-2.52zm-2.54 1.45a.83.83 0 1 1 0 1.66a.83.83 0 0 1 0-1.66");
}

.shv_1hb-b {
  fill: var(--svg-color--d2d2d2, #d2d2d2);
  d: path("M20.42 29.85c4.82 0 4.53-2.1 4.53-2.1l-.01-2.16h-4.6v-.65h6.42s3.09.35 3.09-4.51c0-4.87-2.7-4.7-2.7-4.7h-1.6V18s.09 2.69-2.64 2.69h-4.57s-2.56-.04-2.56 2.47v4.17s-.4 2.52 4.64 2.52m2.54-1.46a.83.83 0 1 1 0-1.65a.83.83 0 0 1 0 1.65");
}
</style><path class="jdfdlccud"/><path class="jinu8xj_q"/><path class="shv_1hb-b"/>`,
		"fallback": "vscode-icons:folder-type-mypy",
	});
}

export default Component;
