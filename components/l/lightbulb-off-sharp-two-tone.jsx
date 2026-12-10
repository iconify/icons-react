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

.xk400j6-q {
  stroke-opacity: 0.4;
  d: path("M5.1721 14.1737L5.0718 14C4.3697 12.7838 4 11.4043 4 10C4 8.3017 4.5292 6.7269 5.4317 5.4317M7.5765 3.2583L8.4739 2.817C9.5376 2.2938 10.7345 2 12 2C16.4183 2 20 5.5817 20 10C20 11.4043 19.6303 12.7838 18.9282 14L18.8279 14.1737M8 18L13 18M10 22L14 22");
}
</style><g class="gp_8x1bzb"><path class="xk400j6-q"/><path class="ahhqo1b4s"/></g>`,
		"fallback": "keyline-icons:lightbulb-off-sharp-two-tone",
	});
}

export default Component;
