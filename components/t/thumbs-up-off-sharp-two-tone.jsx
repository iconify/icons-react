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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pgdybeb5f {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M19.504 19.504L18.4363 22.3511C18.29 22.7414 17.9168 23 17.5 23L2 23C1.4477 23 1 22.5523 1 22L1 10C1 9.4477 1.4477 9 2 9L7.2192 9L7.5754 7.5754L19.504 19.504ZM8.3068 4.6499L9.0299 1.7575C9.1411 1.3123 9.5411 1 10 1L15 1C15.5043 1 15.9297 1.3755 15.9923 1.876L16.8828 9L22 9C22.5523 9 23 9.4477 23 10C23 10.1199 22.9784 10.2388 22.9363 10.3511L20.5013 16.8444L8.3068 4.6499Z");
  stroke: none;
}

.qd3_yxb1d {
  d: path("M18.7273 18.7273L17.5 22L2 22L2 10L8 10L8.4 8.4M8 10L8 22M1.7071 1.7071L22.2929 22.2929");
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="pgdybeb5f"/><path class="qd3_yxb1d"/></g>`,
		"fallback": "keyline-icons:thumbs-up-off-sharp-two-tone",
	});
}

export default Component;
