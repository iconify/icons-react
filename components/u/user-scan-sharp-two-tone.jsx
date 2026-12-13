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
		"content": `<style>.cnd1p5bgq {
  d: path("M12 1L12 23M16 2L16 11M16 13L16 22M20 3L20 7M20 9L20 15M20 17L20 21M12 13L10 13C6.6863 13 4 15.6863 4 19L4 21L12 21M12 3L11 3C9.3431 3 8 4.3431 8 6C8 7.6569 9.3431 9 11 9L12 9");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.yj4kxzekm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 2L11 2C8.7909 2 7 3.7909 7 6C7 8.2091 8.7909 10 11 10L12 10L12 2ZM12 12L10 12C6.134 12 3 15.134 3 19L3 21C3 21.5523 3.4477 22 4 22L12 22L12 12Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="yj4kxzekm"/><path class="cnd1p5bgq"/></g>`,
		"fallback": "keyline-icons:user-scan-sharp-two-tone",
	});
}

export default Component;
