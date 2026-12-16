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
		"content": `<style>.z_a6v4sro {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 20L2 20L2 4L22 4L22 8M6.5 8.38L11.813 12L6.5 15.62L6.5 8.38ZM18 10C19.1046 10 20 10.8954 20 12C20 13.1046 19.1046 14 18 14C16.8954 14 16 13.1046 16 12C16 10.8954 16.8954 10 18 10ZM14 21L14 20C14 18.8954 14.8954 18 16 18L20 18C21.1046 18 22 18.8954 22 20L22 21");
}
</style><path class="z_a6v4sro"/>`,
		"fallback": "keyline-icons:video-user-sharp",
	});
}

export default Component;
