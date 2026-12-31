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
		"content": `<style>.ll8isybvp {
  stroke-opacity: 0.4;
  d: path("M5.636 18.364C7.2647 19.9927 9.5147 21 12 21C16.9706 21 21 16.9706 21 12C21 9.5147 19.9927 7.2647 18.364 5.636M14.8744 3.4688C13.9718 3.1648 13.0051 3 12 3C9.5169 3 7.1441 4.0259 5.4432 5.8349M4.2857 3L4.7293 6.105C4.7683 6.3784 5.0216 6.5683 5.295 6.5293L8.4 6.0857");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rsrhfac5n {
  d: path("M22 2L2 22");
}
</style><g class="nrj6p8qat"><path class="ll8isybvp"/><path class="rsrhfac5n"/></g>`,
		"fallback": "keyline-icons:rotate-ccw-off-two-tone",
	});
}

export default Component;
