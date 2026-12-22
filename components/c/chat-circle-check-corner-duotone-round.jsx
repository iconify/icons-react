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
		"content": `<style>.f150hvbvz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m20.429 12.036l-.019.003a4 4 0 0 0-2.242 1.129l-.812.812a1 1 0 0 1-1.036.237a4.007 4.007 0 0 0-4.825 5.722l-.062.987A9 9 0 0 1 8 20l-5 1l1-5A8.943 8.943 0 0 1 15.226 3.658A8.94 8.94 0 0 1 20.944 12q-.258 0-.515.036");
}

.ft5dv1b6b {
  fill: none;
}

.w4crrnbmd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.433 20.926A8.9 8.9 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.944-4M15 18l2 2l4-4");
}
</style><g class="ft5dv1b6b"><path class="f150hvbvz"/><path class="w4crrnbmd"/></g>`,
		"fallback": "coolicons:chat-circle-check-corner-duotone-round",
	});
}

export default Component;
