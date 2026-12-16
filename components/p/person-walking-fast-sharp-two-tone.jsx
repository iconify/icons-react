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
		"content": `<style>.aqz0_kk8g {
  stroke-opacity: 0.4;
  d: path("M12.7935 17.4131L12 19L9.8504 22.4738");
}

.d4f4xyb6a {
  fill: currentColor;
  d: path("M19 3C19 4.1046 18.1046 5 17 5C15.8954 5 15 4.1046 15 3C15 1.8954 15.8954 1 17 1C18.1046 1 19 1.8954 19 3Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.m2jm9wboh {
  d: path("M16 8L14.5 14L17.5 17.5L19.2279 22.6838M9.9494 14.6858L11.5 10L16 8L18.5 12L22.7253 13.2072M1 6L9 6M1 10L6 10");
}
</style><g class="gp_8x1bzb"><path class="aqz0_kk8g"/><path class="m2jm9wboh"/><path class="d4f4xyb6a"/></g>`,
		"fallback": "keyline-icons:person-walking-fast-sharp-two-tone",
	});
}

export default Component;
