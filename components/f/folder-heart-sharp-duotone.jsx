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
		"content": `<style>.aum8t1p1c {
  stroke-opacity: 0.4;
  d: path("M11.386 20L3 20L3 4L9.5 4L12 6.5L21 6.5L21 10.178");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xql93xbso {
  fill: currentColor;
  d: path("M17 20C15.175 18.4846 13 17.1806 13 15.2361C13 14.0011 14.0745 13 15.4 13C16 13 16.537 13.2123 17 13.5833C17.463 13.2123 18 13 18.6 13C19.9255 13 21 14.0011 21 15.2361C21 17.1806 18.825 18.4846 17 20Z");
  stroke: none;
}

.zggo5fj9q {
  d: path("M17 20C15.175 18.4846 13 17.1806 13 15.2361C13 14.0011 14.0745 13 15.4 13C16 13 16.537 13.2123 17 13.5833C17.463 13.2123 18 13 18.6 13C19.9255 13 21 14.0011 21 15.2361C21 17.1806 18.825 18.4846 17 20Z");
}
</style><g class="gp_8x1bzb"><path class="aum8t1p1c"/><path class="xql93xbso"/><path class="zggo5fj9q"/></g>`,
		"fallback": "keyline-icons:folder-heart-sharp-duotone",
	});
}

export default Component;
