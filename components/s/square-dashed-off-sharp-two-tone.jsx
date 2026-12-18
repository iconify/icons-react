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
		"content": `<style>.ahhqo1b4s {
  d: path("M1.7071 1.7071L22.2929 22.2929");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.h8w2iti3u {
  stroke-opacity: 0.4;
  d: path("M9.5 3L14.5 3M17 3L21 3L21 7M21 9.5L21 14.5M14.5 21L9.5 21M7 21L3 21L3 17M3 14.5L3 9.5");
}
</style><g class="gp_8x1bzb"><path class="h8w2iti3u"/><path class="ahhqo1b4s"/></g>`,
		"fallback": "keyline-icons:square-dashed-off-sharp-two-tone",
	});
}

export default Component;
