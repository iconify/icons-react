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
		"content": `<style>.d1dzqebry {
  d: path("M4 20 15 9");
}

.hca8hzb3j {
  fill: currentColor;
  d: path("m13 7 4 -4 4 4 -4 4Z");
  opacity: var(--svg-opacity--0-2, 0.2);
  stroke: none;
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.o3ru9nfll {
  d: path("m13 7 4 -4 4 4 -4 4Z");
}

.ou7yjlb1b {
  d: path("m15 5 4 4");
}
</style><g class="hntgybcog"><path class="hca8hzb3j"/><path class="d1dzqebry"/><path class="o3ru9nfll"/><path class="ou7yjlb1b"/></g>`,
		"fallback": "iconmind:toothbrush-duotone-thin",
	});
}

export default Component;
