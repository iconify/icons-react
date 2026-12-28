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

.oe-hqkn-s {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16 10C16 12.2091 14.2091 14 12 14C9.7909 14 8 12.2091 8 10C8 7.7909 9.7909 6 12 6C14.2091 6 16 7.7909 16 10Z");
  stroke: none;
}

.z8723-btj {
  d: path("M13 18L12 18C7.206 18 3.0523 14.6771 2 10C3.0523 5.3229 7.206 2 12 2C16.794 2 20.9477 5.3229 22 10C21.8427 10.6991 21.6161 11.368 21.3285 12L21.0619 12.5858M15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.3431 10.3431 7 12 7C13.6569 7 15 8.3431 15 10ZM15.7071 15.7071L22.2929 22.2929M22.2929 15.7071L15.7071 22.2929");
}
</style><g class="gp_8x1bzb"><path class="oe-hqkn-s"/><path class="z8723-btj"/></g>`,
		"fallback": "keyline-icons:eye-x-sharp-two-tone",
	});
}

export default Component;
