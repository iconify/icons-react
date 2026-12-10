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
		"content": `<style>.fsymu9q7s {
  d: path("M8.5 6h6l6 6 -6 6h-6Z");
}

.gk2sjf0kf {
  d: path("M14.5 6v12");
}

.hko1ug_8l {
  fill: currentColor;
  d: path("M8.5 6h6l6 6 -6 6h-6Z");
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

.jrmqdhyqk {
  d: path("M5.5 3v18");
}
</style><g class="hntgybcog"><path class="hko1ug_8l"/><path class="jrmqdhyqk"/><path class="fsymu9q7s"/><path class="gk2sjf0kf"/></g>`,
		"fallback": "iconmind:windsock-duotone-thin",
	});
}

export default Component;
