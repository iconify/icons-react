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
		"content": `<style>.i684nk0pa {
  fill: none;
  stroke: var(--svg-color--fff, #fff);
  stroke-miterlimit: 10;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M23.9 13.95a7.9 7.9 0 1 0 .77 10.97");
}

.qf33d_b6g {
  fill: var(--svg-color--fff, #fff);
  d: path("M29.9 18.46h-7.94a3.46 3.46 0 1 0-1.87 4.61a4 4 0 0 0 2.01-1.73h7.8a8 8 0 0 1 0-2.88M18.8 21.5a1.59 1.59 0 1 1 1.58-1.59a1.6 1.6 0 0 1-1.59 1.59");
}

.y18sezb8e {
  fill: var(--svg-color--a4b100, #a4b100);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}
</style><path class="y18sezb8e"/><path class="qf33d_b6g"/><path class="i684nk0pa"/>`,
		"fallback": "vscode-icons:folder-type-interfaces",
	});
}

export default Component;
