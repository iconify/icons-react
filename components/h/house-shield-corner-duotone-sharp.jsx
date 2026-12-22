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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.fz6hw37yf {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.567 21H4V10l8-7l7.57 6.623M18 15h3v2c0 2-1.25 3.25-3 4c-1.75-.75-3-2-3-4v-2z");
}

.xu6fvrbmd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m19.569 9.623l-.659.753l-1.635.564a1 1 0 0 1-.326.06H15a4 4 0 0 0-4 4v2a7.7 7.7 0 0 0 .567 3v1H4V10l8-7ZM21 15v2c-.002 1.994-1.259 3.253-3 4c-1.741-.747-2.998-2.006-3-4v-2Z");
}
</style><g class="ft5dv1b6b"><path class="xu6fvrbmd"/><path class="fz6hw37yf"/></g>`,
		"fallback": "coolicons:house-shield-corner-duotone-sharp",
	});
}

export default Component;
