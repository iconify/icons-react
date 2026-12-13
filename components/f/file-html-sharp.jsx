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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.jjulqpb-k {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M7.5029 15.141L4.75 18.8469L7.5029 22.5528M16.4971 15.141L19.25 18.8469L16.4971 22.5528M10.9661 22.4654L13.0339 15.2284");
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="zn02t1n3o"/><path class="jjulqpb-k"/></g>`,
		"fallback": "keyline-icons:file-html-sharp",
	});
}

export default Component;
