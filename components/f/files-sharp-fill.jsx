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

.qr4wr9b3s {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M7 14.5L7 22C7 22.5523 7.4477 23 8 23L21 23C21.5523 23 22 22.5523 22 22L22 13C22 12.7348 21.8946 12.4804 21.7071 12.2929L15.7071 6.2929C15.5196 6.1054 15.2652 6 15 6L8 6C7.4477 6 7 6.4477 7 7ZM15 13L15 8.4142L19.5858 13Z");
  stroke: none;
}

.tpgfv_ioa {
  d: path("M16 4L16 2L3 2L3 17L5 17");
}
</style><g class="gp_8x1bzb"><path class="tpgfv_ioa"/><path clip-rule="evenodd" class="qr4wr9b3s"/></g>`,
		"fallback": "keyline-icons:files-sharp-fill",
	});
}

export default Component;
