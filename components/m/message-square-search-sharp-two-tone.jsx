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
		"content": `<style>.cqom7uzef {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 2L21 2C21.5523 2 22 2.4477 22 3L22 17C22 17.5523 21.5523 18 21 18L7.4142 18L3.7071 21.7071C3.5196 21.8946 3.2652 22 3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.wnu8j0u4v {
  d: path("M3 3L21 3L21 17L7 17L3 21L3 3ZM14 9.5C14 10.8807 12.8807 12 11.5 12C10.1193 12 9 10.8807 9 9.5C9 8.1193 10.1193 7 11.5 7C12.8807 7 14 8.1193 14 9.5ZM13.2678 11.2678L15.2929 13.2929");
}
</style><g class="gp_8x1bzb"><path class="cqom7uzef"/><path class="wnu8j0u4v"/></g>`,
		"fallback": "keyline-icons:message-square-search-sharp-two-tone",
	});
}

export default Component;
