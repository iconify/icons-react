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
		"content": `<style>.b64nzlj2w {
  d: path("M11 3L2 3L2 17L22 17L22 14M12 17L12 21M7 21L17 21M18 3C20.2091 3 22 4.7909 22 7C22 9.2091 20.2091 11 18 11C15.7909 11 14 9.2091 14 7C14 4.7909 15.7909 3 18 3Z");
}

.bw1ubuhjt {
  fill: currentColor;
  d: path("M18 6C18.5523 6 19 6.4477 19 7C19 7.5523 18.5523 8 18 8C17.4477 8 17 7.5523 17 7C17 6.4477 17.4477 6 18 6Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.mwq3-eb4o {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 2L11 2L11 14L23 14L23 17C23 17.5523 22.5523 18 22 18L13 18L13 20L17 20L17 22L7 22L7 20L11 20L11 18L2 18C1.4477 18 1 17.5523 1 17L1 3C1 2.4477 1.4477 2 2 2ZM18 2C20.7614 2 23 4.2386 23 7C23 9.7614 20.7614 12 18 12C15.2386 12 13 9.7614 13 7C13 4.2386 15.2386 2 18 2Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="mwq3-eb4o"/><path class="b64nzlj2w"/><path class="bw1ubuhjt"/></g>`,
		"fallback": "keyline-icons:monitor-2-record-sharp-two-tone",
	});
}

export default Component;
