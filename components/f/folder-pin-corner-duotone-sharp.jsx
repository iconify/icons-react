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
		"content": `<style>.d0f5xtu5a {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m10 4l2 2h9v3.675h-.984a7.01 7.01 0 0 0-9.448 3.549c-.8 1.85-.705 3.922-.016 5.789V20H3V4Zm7 17c-1.579-1.055-2.998-3.044-3-5a3 3 0 1 1 6 0c-.002 1.956-1.421 3.945-3 5");
}

.ft5dv1b6b {
  fill: none;
}

.iy3uibcwd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.552 20H3V4h7l2 2h9v3.675M17 21c-1.5-1-3-3-3-5a3 3 0 0 1 6 0c0 2-1.5 4-3 5m0-5h.01");
}
</style><g class="ft5dv1b6b"><path class="d0f5xtu5a"/><path class="iy3uibcwd"/></g>`,
		"fallback": "coolicons:folder-pin-corner-duotone-sharp",
	});
}

export default Component;
