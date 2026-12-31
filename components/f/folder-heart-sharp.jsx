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
		"content": `<style>.c-angkgkf {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.386 20L3 20L3 4L9.5 4L12 6.5L21 6.5L21 10.178M17 20C15.175 18.4846 13 17.1806 13 15.2361C13 14.0011 14.0745 13 15.4 13C16 13 16.537 13.2123 17 13.5833C17.463 13.2123 18 13 18.6 13C19.9255 13 21 14.0011 21 15.2361C21 17.1806 18.825 18.4846 17 20Z");
}
</style><path class="c-angkgkf"/>`,
		"fallback": "keyline-icons:folder-heart-sharp",
	});
}

export default Component;
