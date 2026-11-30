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

.i3v4yfbrd {
  stroke-opacity: 0.4;
  d: path("M16 4L16 2L3 2L3 17L5 17");
}

.j3l7uhuhv {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M14 6L15.4142 6L22 12.5858L22 14L14 14ZM16 9.4142L16 12L18.5858 12Z");
  stroke: none;
}

.vzpw-20mc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 14.5L7 22C7 22.5523 7.4477 23 8 23L21 23C21.5523 23 22 22.5523 22 22L22 13C22 12.7348 21.8946 12.4804 21.7071 12.2929L15.7071 6.2929C15.5196 6.1054 15.2652 6 15 6L8 6C7.4477 6 7 6.4477 7 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="i3v4yfbrd"/><path class="vzpw-20mc"/><path clip-rule="evenodd" class="j3l7uhuhv"/></g>`,
		"fallback": "keyline-icons:files-sharp-duotone",
	});
}

export default Component;
