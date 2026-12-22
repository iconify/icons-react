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
		"content": `<style>.hab2xhisg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 19.458A18.5 18.5 0 0 1 10 21c-3-2-7-6-7-11a7 7 0 1 1 14 0q0 .525-.057 1.035M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9m11 6l-3 3h4l-3 3");
}
</style><path class="hab2xhisg"/>`,
		"fallback": "coolicons:map-pin-zap-corner-round",
	});
}

export default Component;
