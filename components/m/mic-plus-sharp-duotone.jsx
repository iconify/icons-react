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

.nrknczb_y {
  d: path("M16 10.2307L16 11C16 14.866 12.866 18 9 18C5.134 18 2 14.866 2 11L2 10M9 18L9 22M4 22L14 22M19 1L19 9M15 5L23 5");
}

.v5hbf_bzj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 1C11.2091 1 13 2.7909 13 5L13 11C13 13.2091 11.2091 15 9 15C6.7909 15 5 13.2091 5 11L5 5C5 2.7909 6.7909 1 9 1Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="v5hbf_bzj"/><path class="nrknczb_y"/></g>`,
		"fallback": "keyline-icons:mic-plus-sharp-duotone",
	});
}

export default Component;
