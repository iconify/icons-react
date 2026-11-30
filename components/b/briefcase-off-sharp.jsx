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
		"content": `<style>.wil0j0b9o {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8.25 3L15.75 3L15.75 6.5M2 10.5C4.0312 11.6425 8.1252 12.2049 12.1871 12.1871M16.4775 11.9578L17.4665 11.8096C19.3378 11.5292 20.9464 11.0926 22 10.5M9.5 12.1132L9.5 15.5L14.5 15.5L14.5 14.5M21 21L2 21L2 6.5L6.5 6.5M11.1569 6.5L12.1569 6.5L22 6.5L22 16.3431L22 17.3431M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="wil0j0b9o"/>`,
		"fallback": "keyline-icons:briefcase-off-sharp",
	});
}

export default Component;
