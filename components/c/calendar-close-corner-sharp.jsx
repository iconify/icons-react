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
		"content": `<style>.l7zn6lmwn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 21H4V5h16v7M4 9h16M8 3v2m8-2v2m0 11l4 4m0-4l-4 4");
}
</style><path class="l7zn6lmwn"/>`,
		"fallback": "coolicons:calendar-close-corner-sharp",
	});
}

export default Component;
