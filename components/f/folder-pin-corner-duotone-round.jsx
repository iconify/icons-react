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
		"content": `<style>.beqkesrwv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6h5a4.003 4.003 0 0 1 3.976 3.557L20 9.665a7.007 7.007 0 0 0-9.432 3.559c-.8 1.85-.705 3.922-.016 5.789V20H7a4 4 0 0 1-4-4V6a2 2 0 0 1 2-2h5Zm5 15c-1.579-1.055-2.998-3.044-3-5a3 3 0 1 1 6 0c-.002 1.956-1.421 3.945-3 5");
}

.ft5dv1b6b {
  fill: none;
}

.kqzdtnbho {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.552 20H7a4 4 0 0 1-4-4V6a2 2 0 0 1 2-2h5l2 2h5a4 4 0 0 1 3.976 3.557M17 21c-1.5-1-3-3-3-5a3 3 0 0 1 6 0c0 2-1.5 4-3 5m0-5h.01");
}
</style><g class="ft5dv1b6b"><path class="beqkesrwv"/><path class="kqzdtnbho"/></g>`,
		"fallback": "coolicons:folder-pin-corner-duotone-round",
	});
}

export default Component;
