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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.u7ppx2b9w {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12 17L4 17C3.4477 17 3 16.5523 3 16L3 5C3 3.3431 4.3431 2 6 2L18 2C19.6569 2 21 3.3431 21 5L21 16C21 16.5523 20.5523 17 20 17ZM7 12C7 12.5523 7.4477 13 8 13C8.5523 13 9 12.5523 9 12L9 10C9 9.4477 8.5523 9 8 9C7.4477 9 7 9.4477 7 10ZM11 12C11 12.5523 11.4477 13 12 13C12.5523 13 13 12.5523 13 12L13 8.5C13 7.9477 12.5523 7.5 12 7.5C11.4477 7.5 11 7.9477 11 8.5ZM15 12C15 12.5523 15.4477 13 16 13C16.5523 13 17 12.5523 17 12L17 7C17 6.4477 16.5523 6 16 6C15.4477 6 15 6.4477 15 7Z");
  stroke: none;
}

.yp25-fb0x {
  d: path("M2 16L22 16M8 16L6.5 21M16 16L17.5 21M12 16L12 19");
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="u7ppx2b9w"/><path class="yp25-fb0x"/></g>`,
		"fallback": "keyline-icons:easel-chart-fill",
	});
}

export default Component;
