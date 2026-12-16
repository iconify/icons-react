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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s6h1wob5s {
  d: path("M2 4L2 3C2 2.4477 2.4477 2 3 2L7 2C7.5523 2 8 2.4477 8 3L8 4M5 2L5 9M3.5 9L6.5 9");
}

.vjr6tyoam {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M11 5C11 4.4477 11.4477 4 12 4L19 4C21.2091 4 23 5.7909 23 8L23 19C23 21.2091 21.2091 23 19 23L8 23C5.7909 23 4 21.2091 4 19L4 13C4 12.4477 4.4477 12 5 12L6.6 12C9.0301 12 11 10.0301 11 7.6L11 5ZM11 11.27L11 15.73C11 16.33 11.6106 16.7 12.0813 16.38L15.8339 13.83C16.0554 13.68 16.0554 13.32 15.8339 13.17L12.0813 10.62C11.6106 10.3 11 10.67 11 11.27Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="vjr6tyoam"/><path class="s6h1wob5s"/></g>`,
		"fallback": "keyline-icons:text-to-video-fill",
	});
}

export default Component;
