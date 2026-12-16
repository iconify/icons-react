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

.gz76-8bfq {
  d: path("M11 20L3 20L3 4L9.5 4L12 6.5L21 6.5L21 8.5M14 15L21 15L21 20L14 20L14 15ZM15.5 15L15.5 13C15.5 11.8954 16.3954 11 17.5 11C18.6046 11 19.5 11.8954 19.5 13L19.5 15");
}

.ko9vcfb_l {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 15C13 14.4477 13.4477 14 14 14L21 14C21.5523 14 22 14.4477 22 15L22 20C22 20.5523 21.5523 21 21 21L14 21C13.4477 21 13 20.5523 13 20L13 15Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="ko9vcfb_l"/><path class="gz76-8bfq"/></g>`,
		"fallback": "keyline-icons:folder-lock-sharp-two-tone",
	});
}

export default Component;
