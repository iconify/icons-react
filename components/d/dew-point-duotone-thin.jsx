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
		"content": `<style>.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.inwb-c11n {
  d: path("m12 3 2.5 2.5a2.5 2.5 0 0 1 -5 0Z");
}

.ukztoppiz {
  d: path("M20 11a8 8 0 0 1 -16 0");
}

.vrjznzvwg {
  fill: currentColor;
  d: path("m12 3 2.5 2.5a2.5 2.5 0 0 1 -5 0Z");
  opacity: var(--svg-opacity--0-2, 0.2);
  stroke: none;
}
</style><g class="hntgybcog"><path class="vrjznzvwg"/><path class="inwb-c11n"/><path class="ukztoppiz"/></g>`,
		"fallback": "iconmind:dew-point-duotone-thin",
	});
}

export default Component;
