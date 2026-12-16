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
		"content": `<style>.b7lako5fa {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 14C11.2091 14 13 15.7909 13 18C13 20.2091 11.2091 22 9 22C6.7909 22 5 20.2091 5 18C5 15.7909 6.7909 14 9 14Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.t062iebfj {
  d: path("M6.2929 2.7071L2 7L6.2929 11.2929M17.7071 2.7071L22 7L17.7071 11.2929M1 18L6 18M12 18L23 18M9 15C10.6569 15 12 16.3431 12 18C12 19.6569 10.6569 21 9 21C7.3431 21 6 19.6569 6 18C6 16.3431 7.3431 15 9 15Z");
}
</style><g class="gp_8x1bzb"><path class="b7lako5fa"/><path class="t062iebfj"/></g>`,
		"fallback": "keyline-icons:code-playhead-sharp-two-tone",
	});
}

export default Component;
