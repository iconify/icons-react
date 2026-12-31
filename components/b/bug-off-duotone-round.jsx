import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ffs9ufj4w {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m17 10l-5.871-5.871A3 3 0 0 1 15 7a2.003 2.003 0 0 1 2 2Zm-.608 5.392A5 5 0 0 1 7 13V9c0-.787.46-1.5 1.177-1.823Z");
}

.ft5dv1b6b {
  fill: none;
}

.tvccfqbda {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M17 11V9a2 2 0 0 0-2-2h-1m-5.823.177A2 2 0 0 0 7 9v4a5 5 0 0 0 9.392 2.392M11.129 4.129A3 3 0 0 1 15 7m-3 4v7m-5-7L4 8m3 5H3m5 3l-3 3m12-8l3-3M3 2l19 19");
}
</style><g class="ft5dv1b6b"><path class="ffs9ufj4w"/><path class="tvccfqbda"/></g>`,
		"fallback": "coolicons:bug-off-duotone-round",
	});
}

export default Component;
