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
		"content": `<style>.ecfw0sbwp {
  fill: currentColor;
  d: path("M20 4C20 5.1046 19.1046 6 18 6C16.8954 6 16 5.1046 16 4C16 2.8954 16.8954 2 18 2C19.1046 2 20 2.8954 20 4Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.i7-r7hbmt {
  stroke-opacity: 0.4;
  d: path("M3.5615 21.1725L7.5 18.4999L8 16L8.1608 15.1961");
}

.k2k_ddcju {
  d: path("M20.6838 12.2721L20 12.5L17 13.5001L16 9.5L10 8.5L7 11.5L6.7071 11.7929M11.7 20.4L12 20L15 16L11 13.5L15.5 9.5L15.5615 9.4453");
}
</style><g class="gp_8x1bzb"><path class="i7-r7hbmt"/><path class="k2k_ddcju"/><path class="ecfw0sbwp"/></g>`,
		"fallback": "keyline-icons:sprint-sharp-two-tone",
	});
}

export default Component;
