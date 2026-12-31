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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.l6slswbhd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4.088 12.182a8 8 0 1 1 15.824 0M8 9c0-2 2.5-2 2.5 0m3 0c0-2 2.5-2 2.5 0m-7 3h6c0 2.5-1.3 4-3 4s-3-1.5-3-4m-5.452 6.193l2.1 2.2c1.657 1.736 4.261-.75 2.604-2.486l-2.1-2.2c-1.657-1.736-4.261.75-2.604 2.486m14.3-2.486l-2.1 2.2c-1.657 1.736.947 4.222 2.604 2.486l2.1-2.2c1.657-1.736-.947-4.222-2.604-2.486");
}

.nw5jnnb2h {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 12h6c0 2.5-1.3 4-3 4s-3-1.5-3-4m-3.352 8.393l-2.1-2.2c-1.655-1.738.944-4.219 2.604-2.486l2.1 2.2c1.655 1.738-.944 4.219-2.604 2.486m10.1-2.486l2.1-2.2c1.66-1.733 4.259.748 2.604 2.486l-2.1 2.2c-1.66 1.733-4.259-.748-2.604-2.486");
}
</style><g class="ft5dv1b6b"><path class="nw5jnnb2h"/><path class="l6slswbhd"/></g>`,
		"fallback": "coolicons:hugging-face-duotone-sharp",
	});
}

export default Component;
