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
		"content": `<style>.wotyi5blb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 2.5L2 6.5M6 1L6 8M10 2.5L10 6.5M13 5L22 5L22 22L5 22L5 10M12 14C13.1046 14 14 14.8954 14 16C14 17.1046 13.1046 18 12 18C10.8954 18 10 17.1046 10 16C10 14.8954 10.8954 14 12 14ZM14 16L14 9L17.4 11.55");
}
</style><path class="wotyi5blb"/>`,
		"fallback": "keyline-icons:audio-to-music-sharp",
	});
}

export default Component;
