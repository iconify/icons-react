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
		"content": `<style>.cr4s3wbjd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.6638 6.0069C11.7753 6.0023 11.8874 6 12 6C16.4183 6 20 9.5817 20 14C20 14.1126 19.9977 14.2247 19.9931 14.3362M18.5683 18.5683C17.1229 20.6426 14.72 22 12 22C7.5817 22 4 18.4183 4 14C4 11.28 5.3574 8.8771 7.4317 7.4317M9 2L15 2M12 2L12 6M17.6569 8.3431L19 7M2 2L22 22");
}
</style><path class="cr4s3wbjd"/>`,
		"fallback": "keyline-icons:timer-off",
	});
}

export default Component;
