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
		"content": `<style>.c2dgibcnu {
  d: path("M3 20L21 20");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.lzoq6ubol {
  fill: currentColor;
  d: path("M3.1679 15.4453L11.1679 3.4453C11.5638 2.8516 12.4362 2.8516 12.8321 3.4453L20.8321 15.4453C21.2751 16.1099 20.7987 17 20 17L4 17C3.2013 17 2.7249 16.1099 3.1679 15.4453Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="lzoq6ubol"/><path class="c2dgibcnu"/></g>`,
		"fallback": "keyline-icons:eject-sharp-fill",
	});
}

export default Component;
