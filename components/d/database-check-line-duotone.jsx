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

.mm89-227h {
  d: path("M15.5 20.35L17.1 21.95L20 18.55");
}

.vg7-g9bjd {
  d: path("M4 6V18C4 20.2091 7.5817 22 12 22C12.2716 22 12.5399 21.9932 12.8045 21.98M4 6C4 8.2091 7.5817 10 12 10C16.4183 10 20 8.2091 20 6M4 6C4 3.7909 7.5817 2 12 2C16.4183 2 20 3.7909 20 6M20 6V15.4M20 12C20 14.2091 16.4183 16 12 16C7.5817 16 4 14.2091 4 12");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="vg7-g9bjd"/><path class="mm89-227h"/></g>`,
		"fallback": "solar:database-check-line-duotone",
	});
}

export default Component;
