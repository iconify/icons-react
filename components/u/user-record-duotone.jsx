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
		"content": `<style>.cyktdrb9b {
  fill: currentColor;
  d: path("M17.5 15C18.3284 15 19 15.6716 19 16.5C19 17.3284 18.3284 18 17.5 18C16.6716 18 16 17.3284 16 16.5C16 15.6716 16.6716 15 17.5 15Z");
  stroke: none;
}

.hb-gooakl {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 12C9.5523 12 10 12.4477 10 13L10 21C10 21.5523 9.5523 22 9 22L3 22C1.8954 22 1 21.1046 1 20L1 19C1 15.134 4.134 12 8 12L9 12ZM9 2C11.2091 2 13 3.7909 13 6C13 8.2091 11.2091 10 9 10C6.7909 10 5 8.2091 5 6C5 3.7909 6.7909 2 9 2Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.wcu_94b5s {
  d: path("M17.5 12C19.9853 12 22 14.0147 22 16.5C22 18.9853 19.9853 21 17.5 21C15.0147 21 13 18.9853 13 16.5C13 14.0147 15.0147 12 17.5 12Z");
}
</style><g class="nrj6p8qat"><path class="hb-gooakl"/><path class="wcu_94b5s"/><path class="cyktdrb9b"/></g>`,
		"fallback": "keyline-icons:user-record-duotone",
	});
}

export default Component;
