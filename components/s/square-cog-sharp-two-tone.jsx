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

.v8hgvi38z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2Z");
  stroke: none;
}

.yn373bbea {
  d: path("M3 3L21 3L21 21L3 21ZM14.5 12C14.5 13.3807 13.3807 14.5 12 14.5C10.6193 14.5 9.5 13.3807 9.5 12C9.5 10.6193 10.6193 9.5 12 9.5C13.3807 9.5 14.5 10.6193 14.5 12ZM14.74 12L16.75 12M13.9375 13.9375L15.3588 15.3588M12 14.74L12 16.75M10.0625 13.9375L8.6412 15.3588M9.26 12L7.25 12M10.0625 10.0625L8.6412 8.6412M12 9.26L12 7.25M13.9375 10.0625L15.3588 8.6412");
}
</style><g class="gp_8x1bzb"><path class="v8hgvi38z"/><path class="yn373bbea"/></g>`,
		"fallback": "keyline-icons:square-cog-sharp-two-tone",
	});
}

export default Component;
