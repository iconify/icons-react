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
		"content": `<style>.cc-u3pbua {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 15V4a8.4 8.4 0 0 1 1.435-.565l12.318 12.318c-1.986.344-3.867-.187-5.753-.753c-2.5-.75-5-1.5-8 0m16-3l-8-8c2.5.75 5 1.5 8 0Z");
}

.ft5dv1b6b {
  fill: none;
}

.kuikdhjqk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5.435 3.435q-.7.2-1.435.565v11c5.22-2.61 8.926 1.592 13.753.753M20 12V4c-3 1.5-5.5.75-8 0M4 15v6M4 2l16 16");
}
</style><g class="ft5dv1b6b"><path class="cc-u3pbua"/><path class="kuikdhjqk"/></g>`,
		"fallback": "coolicons:flag-off-duotone-round",
	});
}

export default Component;
