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

.s7n2-bcis {
  d: path("M16 4L16 2L3 2L3 17L5 17M15 7L8 7L8 22L21 22L21 13ZM15 7L15 13L21 13");
}

.vzpw-20mc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 14.5L7 22C7 22.5523 7.4477 23 8 23L21 23C21.5523 23 22 22.5523 22 22L22 13C22 12.7348 21.8946 12.4804 21.7071 12.2929L15.7071 6.2929C15.5196 6.1054 15.2652 6 15 6L8 6C7.4477 6 7 6.4477 7 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="vzpw-20mc"/><path class="s7n2-bcis"/></g>`,
		"fallback": "keyline-icons:files-sharp-two-tone",
	});
}

export default Component;
