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

.ktkuo0bsy {
  d: path("M22.2929 1.7071L1.7071 22.2929");
}

.r9ewoyb3j {
  stroke-opacity: 0.4;
  d: path("M5.636 18.364C7.2647 19.9927 9.5147 21 12 21C16.9706 21 21 16.9706 21 12C21 9.5147 19.9927 7.2647 18.364 5.636M15.9677 3.9195C14.7708 3.3307 13.424 3 12 3C9.5169 3 7.1441 4.0259 5.4432 5.8349L4.9867 6.3204M4.1631 2.1414L4.7999 6.5999L9.2586 5.9631");
}
</style><g class="gp_8x1bzb"><path class="r9ewoyb3j"/><path class="ktkuo0bsy"/></g>`,
		"fallback": "keyline-icons:rotate-ccw-off-sharp-two-tone",
	});
}

export default Component;
