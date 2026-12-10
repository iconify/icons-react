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
		"content": `<style>.g5jrsybhk {
  d: path("m15 12 -3 3");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.k9wsozbjv {
  fill: currentColor;
  d: path("M10 17.5h6v3h-6Z");
  opacity: var(--svg-opacity--0-2, 0.2);
  stroke: none;
}

.ka-rxzb9o {
  d: path("m6 3 9 9");
}

.mboms7b8z {
  d: path("m15 12 3 3");
}

.rwivcnwaw {
  d: path("M10 17.5h6v3h-6Z");
}
</style><g class="hntgybcog"><path class="k9wsozbjv"/><path class="ka-rxzb9o"/><path class="g5jrsybhk"/><path class="mboms7b8z"/><path class="rwivcnwaw"/></g>`,
		"fallback": "iconmind:litter-pick-duotone-thin",
	});
}

export default Component;
