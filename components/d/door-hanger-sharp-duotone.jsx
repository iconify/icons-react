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

.guavaxlne {
  d: path("M9 17.8L15 17.8");
}

.n39azmbbg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 8L19 22C19 22.5523 18.5523 23 18 23L6 23C5.4477 23 5 22.5523 5 22L5 14.4C5 13.9696 5.2754 13.5874 5.6838 13.4513L16.9999 9.6793L17 8C17 5.2386 14.7614 3 12 3C9.2386 3 7 5.2386 7 8L7 9L5 9L5 8C5 4.134 8.134 1 12 1C15.866 1 19 4.134 19 8Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="n39azmbbg"/><path class="guavaxlne"/></g>`,
		"fallback": "keyline-icons:door-hanger-sharp-duotone",
	});
}

export default Component;
