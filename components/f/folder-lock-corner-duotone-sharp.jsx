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
		"content": `<style>.brjymibrm {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 20H3V4h7l2 2h9v4.343M15 17h6v4h-6Zm1 0v-1a2 2 0 1 1 4 0v1");
}

.ft5dv1b6b {
  fill: none;
}

.s16jpkbdi {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6h9v4.343h-.983a5.99 5.99 0 0 0-5.906 1.08a5.9 5.9 0 0 0-1.704 2.387a1 1 0 0 1-.227.345A4 4 0 0 0 11 17v3H3V4h7Z");
}
</style><g class="ft5dv1b6b"><path class="s16jpkbdi"/><path class="brjymibrm"/></g>`,
		"fallback": "coolicons:folder-lock-corner-duotone-sharp",
	});
}

export default Component;
