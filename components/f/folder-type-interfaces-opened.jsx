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

.jsgibkm-r {
  fill: var(--svg-color--b6c133, #b6c133);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.lv4us6b5q {
  fill: var(--svg-color--b6c133, #b6c133);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.qf33d_b6g {
  fill: var(--svg-color--fff, #fff);
  d: path("M29.9 18.46h-7.94a3.46 3.46 0 1 0-1.87 4.61a4 4 0 0 0 2.01-1.73h7.8a8 8 0 0 1 0-2.88M18.8 21.5a1.59 1.59 0 1 1 1.58-1.59a1.6 1.6 0 0 1-1.59 1.59");
}
</style><path class="jsgibkm-r"/><path class="lv4us6b5q"/><path class="qf33d_b6g"/><path class="i684nk0pa"/>`,
		"fallback": "vscode-icons:folder-type-interfaces-opened",
	});
}

export default Component;
