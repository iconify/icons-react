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

.jes6648lb {
  d: path("M3 11L13 11L13 21L3 21L3 11ZM15.7071 8.2929L20.8243 3.1757M16 3L21 3L21 8");
}

.ri8ju34sw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 11C2 10.4477 2.4477 10 3 10L13 10C13.5523 10 14 10.4477 14 11L14 21C14 21.5523 13.5523 22 13 22L3 22C2.4477 22 2 21.5523 2 21L2 11Z");
  stroke: none;
}

.uly07ubxk {
  stroke-opacity: 0.4;
  d: path("M3 7L3 3L7 3M9 3L14 3M21 10L21 15M21 17L21 21L17 21");
}
</style><g class="gp_8x1bzb"><path class="ri8ju34sw"/><path class="jes6648lb"/><path class="uly07ubxk"/></g>`,
		"fallback": "keyline-icons:scale-up-sharp-two-tone",
	});
}

export default Component;
