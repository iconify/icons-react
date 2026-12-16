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

.xxlj83b1f {
  d: path("M2 2.5L2 6.5M6 1L6 8M10 2.5L10 6.5M13 5L22 5L22 22L5 22L5 10M12 14C13.1046 14 14 14.8954 14 16C14 17.1046 13.1046 18 12 18C10.8954 18 10 17.1046 10 16C10 14.8954 10.8954 14 12 14ZM14 16L14 9L17.4 11.55");
}

.zdvdnk5zm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 4L22 4C22.5523 4 23 4.4477 23 5L23 22C23 22.5523 22.5523 23 22 23L5 23C4.4477 23 4 22.5523 4 22L4 10L10.33 10L13 7.33L13 4Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="zdvdnk5zm"/><path class="xxlj83b1f"/></g>`,
		"fallback": "keyline-icons:audio-to-music-sharp-two-tone",
	});
}

export default Component;
