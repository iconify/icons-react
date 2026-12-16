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

.k1_a07b6g {
  d: path("M10 20L3 20L3 4L9.5 4L12 6.5L21 6.5L21 9M17 12C19.2091 12 21 13.7909 21 16C21 18.2091 19.2091 20 17 20C14.7909 20 13 18.2091 13 16C13 13.7909 14.7909 12 17 12Z");
}

.l9wzcdczt {
  fill: currentColor;
  d: path("M17 15C17.5523 15 18 15.4477 18 16C18 16.5523 17.5523 17 17 17C16.4477 17 16 16.5523 16 16C16 15.4477 16.4477 15 17 15Z");
  stroke: none;
}

.u6vi5bb7c {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 3L9.5 3C9.7652 3 10.0196 3.1054 10.2071 3.2929L12.4142 5.5L21 5.5C21.5523 5.5 22 5.9477 22 6.5L22 9L10 9L10 21L3 21C2.4477 21 2 20.5523 2 20L2 4C2 3.4477 2.4477 3 3 3ZM17 11C19.7614 11 22 13.2386 22 16C22 18.7614 19.7614 21 17 21C14.2386 21 12 18.7614 12 16C12 13.2386 14.2386 11 17 11Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="u6vi5bb7c"/><path class="k1_a07b6g"/><path class="l9wzcdczt"/></g>`,
		"fallback": "keyline-icons:folder-record-sharp-two-tone",
	});
}

export default Component;
