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
		"content": `<style>.ec2jk3bsy {
  fill: currentColor;
  d: path("M15 3C15 4.1046 14.1046 5 13 5C11.8954 5 11 4.1046 11 3C11 1.8954 11.8954 1 13 1C14.1046 1 15 1.8954 15 3Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.iy2xfgb3n {
  d: path("M12 8L10.5 14L13.5 17.5L15.2279 22.6838M5.9494 14.6858L7.5 10L12 8L14.5 12L18.7253 13.2072");
}

.lusu8abjr {
  stroke-opacity: 0.4;
  d: path("M8.7935 17.4131L8 19L5.8504 22.4738");
}
</style><g class="gp_8x1bzb"><path class="lusu8abjr"/><path class="iy2xfgb3n"/><path class="ec2jk3bsy"/></g>`,
		"fallback": "keyline-icons:person-walking-sharp-two-tone",
	});
}

export default Component;
