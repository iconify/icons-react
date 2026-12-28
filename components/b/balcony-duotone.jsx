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
		"content": `<style>.j-6156b0a {
  d: path("M2 14L22 14M2 22L22 22M4 14L4 22M9 14L9 22M15 14L15 22M20 14L20 22");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s64phmbgo {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 11L6 11C5.4477 11 5 10.5523 5 10L5 8C5 4.134 8.134 1 12 1C15.866 1 19 4.134 19 8L19 10C19 10.5523 18.5523 11 18 11Z");
  stroke: none;
}

.wtyeoihdx {
  fill: currentColor;
  d: path("M11 11L7 11L7 8C7 5.5811 8.7178 3.5633 11 3.1ZM13 3.1C15.2822 3.5633 17 5.5811 17 8L17 11L13 11Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="s64phmbgo"/><path class="wtyeoihdx"/><path class="j-6156b0a"/></g>`,
		"fallback": "keyline-icons:balcony-duotone",
	});
}

export default Component;
