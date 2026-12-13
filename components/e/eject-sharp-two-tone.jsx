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
		"content": `<style>.fbcd82bmm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.1679 15.4453L11.1679 3.4453C11.5638 2.8516 12.4362 2.8516 12.8321 3.4453L20.8321 15.4453C21.2751 16.1099 20.7987 17 20 17L4 17C3.2013 17 2.7249 16.1099 3.1679 15.4453Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pre-5__if {
  d: path("M4 16L12 4L20 16L4 16ZM3 20L21 20");
}
</style><g class="gp_8x1bzb"><path class="fbcd82bmm"/><path class="pre-5__if"/></g>`,
		"fallback": "keyline-icons:eject-sharp-two-tone",
	});
}

export default Component;
