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
		"content": `<style>.qz1hmpb1t {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 19L5 7.2995C5 7.1953 5.0326 7.0937 5.0931 7.0089L7.0931 4.2089C7.2925 3.9297 7.7075 3.9297 7.9069 4.2089L9.9069 7.0089C9.9674 7.0937 10 7.1953 10 7.2995L10 19C10 19.5523 9.5523 20 9 20L6 20C5.4477 20 5 19.5523 5 19ZM14 19L14 7.2995C14 7.1953 14.0326 7.0937 14.0931 7.0089L16.0931 4.2089C16.2925 3.9297 16.7075 3.9297 16.9069 4.2089L18.9069 7.0089C18.9674 7.0937 19 7.1953 19 7.2995L19 19C19 19.5523 18.5523 20 18 20L15 20C14.4477 20 14 19.5523 14 19ZM2 9L5 9M10 9L14 9M19 9L22 9M2 15L5 15M10 15L14 15M19 15L22 15");
}
</style><path class="qz1hmpb1t"/>`,
		"fallback": "keyline-icons:fence",
	});
}

export default Component;
