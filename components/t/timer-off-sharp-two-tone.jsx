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
		"content": `<style>.bqergrb3n {
  d: path("M18.5683 18.5683C17.1229 20.6426 14.72 22 12 22C7.5817 22 4 18.4183 4 14C4 11.28 5.3574 8.8771 7.4317 7.4317M1.7071 1.7071L22.2929 22.2929");
}

.dwn2ccbwd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.2854 19.2854C17.6495 21.5365 14.9957 23 12 23C7.0294 23 3 18.9706 3 14C3 11.0043 4.4635 8.3505 6.7146 6.7146ZM19.0319 8.3823C20.2635 9.922 21 11.875 21 14C21 15.0046 20.8354 15.9708 20.5317 16.8731L9.1269 5.4683C9.7256 5.2668 10.3525 5.1265 11 5.0549L11 3L8 3L8 1L16 1L16 3L13 3L13 5.0549C14.7359 5.2468 16.3229 5.9324 17.6177 6.9681L18.5858 6L20 7.4142Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="gp_8x1bzb"><path class="dwn2ccbwd"/><path class="bqergrb3n"/></g>`,
		"fallback": "keyline-icons:timer-off-sharp-two-tone",
	});
}

export default Component;
