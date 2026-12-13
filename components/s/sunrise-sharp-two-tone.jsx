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

.pspnvdo9o {
  d: path("M7.5 19L7.5 18C7.5 15.5147 9.5147 13.5 12 13.5C14.4853 13.5 16.5 15.5147 16.5 18L16.5 19M1 18L4.5 18M19.5 18L23 18M4.2218 10.2218L6.6967 12.6967M19.7782 10.2218L17.3033 12.6967");
}

.x3fjdqojm {
  stroke-opacity: 0.4;
  d: path("M1 22L23 22M12 10L12 2M8.2071 5.7929L12 2L15.7929 5.7929");
}

.zhxxvbc_n {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6.5 19V18C6.5 14.9624 8.9624 12.5 12 12.5C15.0376 12.5 17.5 14.9624 17.5 18V19Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="zhxxvbc_n"/><path class="x3fjdqojm"/><path class="pspnvdo9o"/></g>`,
		"fallback": "keyline-icons:sunrise-sharp-two-tone",
	});
}

export default Component;
