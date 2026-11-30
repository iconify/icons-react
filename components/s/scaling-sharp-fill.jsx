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
		"content": `<style>.g7isddbvp {
  fill: currentColor;
  d: path("M6.5 13L10 13C10.5523 13 11 13.4477 11 14L11 21C11 21.5523 10.5523 22 10 22L3 22C2.4477 22 2 21.5523 2 21L2 14C2 13.4477 2.4477 13 3 13Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.wlc2w5-tc {
  d: path("M12.1212 11.8788L16.8243 7.1757M12 7L17 7L17 12M3 7L3 3L7 3M9.5 3L14.5 3M17 3L21 3L21 7M21 9.5L21 14.5M21 17L21 21L17 21");
}
</style><g class="gp_8x1bzb"><path class="g7isddbvp"/><path class="wlc2w5-tc"/></g>`,
		"fallback": "keyline-icons:scaling-sharp-fill",
	});
}

export default Component;
