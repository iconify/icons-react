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
		"content": `<style>.ehrxhfnez {
  d: path("M12 22L20 14L16 14L16 6L8 6L8 14L4 14ZM7 2L17 2");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zyolis38x {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16 5C16.5522 5.00002 17 5.44772 17 6L17 13L20 13C20.4044 13 20.769 13.2436 20.9238 13.6172C21.0786 13.9909 20.993 14.421 20.707 14.707L12.707 22.707C12.3165 23.0975 11.6835 23.0975 11.2929 22.707L3.29294 14.707C3.00694 14.421 2.92136 13.9909 3.07614 13.6172C3.23096 13.2436 3.59556 13 3.99997 13L6.99997 13L6.99997 6C6.99997 5.44772 7.44769 5 7.99997 5L16 5Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="zyolis38x"/><path class="ehrxhfnez"/></g>`,
		"fallback": "keyline-icons:arrow-big-down-dash-sharp-two-tone",
	});
}

export default Component;
