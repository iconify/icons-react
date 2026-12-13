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
		"content": `<style>.sp7-3pumk {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3L21 3L21 21L3 21L3 3ZM12 7C13.3807 7 14.5 8.1193 14.5 9.5C14.5 10.8807 13.3807 12 12 12C10.6193 12 9.5 10.8807 9.5 9.5C9.5 8.1193 10.6193 7 12 7ZM7 21L7 16L17 16L17 21M3 8.7L8.7 3M3 14.35L5.7 11.65M17.85 12.15L21 9M17.5 6.5L21 3");
}
</style><path class="sp7-3pumk"/>`,
		"fallback": "keyline-icons:image-background-sharp",
	});
}

export default Component;
