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

.jrmqdhyqk {
  d: path("M5.5 3v18");
}

.s0phu2bbs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2-5px, 2.5px);
}
</style><g class="s0phu2bbs"><path class="jrmqdhyqk"/><path class="fsymu9q7s"/><path class="gk2sjf0kf"/></g>`,
		"fallback": "iconmind:windsock-outline-bold",
	});
}

export default Component;
