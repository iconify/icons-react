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

.kbeolj8mg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 11L5 8C5 4.134 8.134 1 12 1C15.866 1 19 4.134 19 8L19 11Z");
  stroke: none;
}

.y5jvylicy {
  d: path("M6 11L6 8C6 4.6863 8.6863 2 12 2C15.3137 2 18 4.6863 18 8L18 11M12 2L12 11M1 14L23 14M1 22L23 22M4 14L4 22M9 14L9 22M15 14L15 22M20 14L20 22");
}
</style><g class="gp_8x1bzb"><path class="kbeolj8mg"/><path class="y5jvylicy"/></g>`,
		"fallback": "keyline-icons:balcony-sharp-two-tone",
	});
}

export default Component;
