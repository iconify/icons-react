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

.hkg4hmbou {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.379 20.923A9 9 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.923-4.621M20 20a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}

.xy_zv4bwu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19.944 11.447a6.84 6.84 0 0 0-6.776 1.716a6.85 6.85 0 0 0-1.721 6.781l-.068.979A9 9 0 0 1 8 20l-5 1l1-5A8.944 8.944 0 0 1 14.837 3.517a8.94 8.94 0 0 1 6.086 7.862Z");
}
</style><g class="ft5dv1b6b"><path class="xy_zv4bwu"/><path class="hkg4hmbou"/></g>`,
		"fallback": "coolicons:chat-circle-search-corner-duotone-sharp",
	});
}

export default Component;
