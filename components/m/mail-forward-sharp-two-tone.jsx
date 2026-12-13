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
		"content": `<style>.aviv-4bnj {
  d: path("M12 20L2 20L2 4L22 4L22 10.7574M2 7L11.2929 11C11.7154 11.2817 12.2846 11.2817 12.7071 11L22 7M18.7071 12.7071L22 16L18.7071 19.2929M22 16L15 16L15 21");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.vfmusxxtp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 7L2 4L22 4L22 7L12.7071 11C12.2846 11.2817 11.7154 11.2817 11.2929 11Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="vfmusxxtp"/><path class="aviv-4bnj"/></g>`,
		"fallback": "keyline-icons:mail-forward-sharp-two-tone",
	});
}

export default Component;
