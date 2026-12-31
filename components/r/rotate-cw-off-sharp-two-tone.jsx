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

.ls42znblh {
  stroke-opacity: 0.4;
  d: path("M18.364 18.364C16.7353 19.9927 14.4853 21 12 21C7.0294 21 3 16.9706 3 12C3 9.5147 4.0074 7.2647 5.636 5.636M8.0323 3.9195C9.2292 3.3307 10.576 3 12 3C14.4831 3 16.8559 4.0259 18.5568 5.8349L19.0133 6.3204M19.8369 2.1414L19.2001 6.5999L14.7414 5.9631");
}
</style><g class="gp_8x1bzb"><path class="ls42znblh"/><path class="ahhqo1b4s"/></g>`,
		"fallback": "keyline-icons:rotate-cw-off-sharp-two-tone",
	});
}

export default Component;
