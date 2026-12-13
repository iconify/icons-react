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

.hz6enyx6i {
  stroke-opacity: 0.4;
  d: path("M5.5 10L5.5 6.5C5.5 4.0147 7.5147 2 10 2C12.4853 2 14.5 4.0147 14.5 6.5L14.5 8M10.5 10L2 10L2 22L9.5 22");
}

.iatzvjbwt {
  d: path("M22 16.5C22 19.5376 19.5376 22 16.5 22C13.4624 22 11 19.5376 11 16.5C11 13.4624 13.4624 11 16.5 11C19.5376 11 22 13.4624 22 16.5Z");
}

.xg6f238zq {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M16.5 11C19.5376 11 22 13.4624 22 16.5C22 19.5376 19.5376 22 16.5 22C13.4624 22 11 19.5376 11 16.5C11 13.4624 13.4624 11 16.5 11ZM15 17L15 14.1L17 14.1L17 16L18.9 16L18.9 18L16 18C15.4477 18 15 17.5523 15 17Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="hz6enyx6i"/><path clip-rule="evenodd" class="xg6f238zq"/><path class="iatzvjbwt"/></g>`,
		"fallback": "keyline-icons:lock-clock-sharp-duotone",
	});
}

export default Component;
