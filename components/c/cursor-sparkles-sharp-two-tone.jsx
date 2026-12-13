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
		"content": `<style>.bj-0g0b_f {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8.9737 8.9553L13.4001 22L16.4918 16.2705L22 13.6016L8.9737 8.9553Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.sf41u5dyp {
  d: path("M8.9737 8.9553L13.4001 22L16.4918 16.2705L22 13.6016L8.9737 8.9553Z");
}

.z3w9o1b2x {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13.8433 1.2337L14.3873 2.6127L15.7663 3.1567C15.9074 3.2123 16 3.3485 16 3.5C16 3.6515 15.9074 3.7877 15.7663 3.8433L14.3873 4.3873L13.8433 5.7663C13.7877 5.9074 13.6515 6 13.5 6C13.3485 6 13.2123 5.9074 13.1567 5.7663L12.6127 4.3873L11.2337 3.8433C11.0926 3.7877 11 3.6515 11 3.5C11 3.3485 11.0926 3.2123 11.2337 3.1567L12.6127 2.6127L13.1567 1.2337C13.2123 1.0926 13.3485 1 13.5 1C13.6515 1 13.7877 1.0926 13.8433 1.2337Z");
  stroke: none;
}

.zr5m9kbwl {
  fill: currentColor;
  d: path("M5.5492 1.3739L6.4196 3.5804L8.6261 4.4508C8.8518 4.5397 9 4.7576 9 5C9 5.2424 8.8518 5.4603 8.6261 5.5492L6.4196 6.4196L5.5492 8.6261C5.4603 8.8518 5.2424 9 5 9C4.7576 9 4.5397 8.8518 4.4508 8.6261L3.5804 6.4196L1.3739 5.5492C1.1482 5.4603 1 5.2424 1 5C1 4.7576 1.1482 4.5397 1.3739 4.4508L3.5804 3.5804L4.4508 1.3739C4.5397 1.1482 4.7576 1 5 1C5.2424 1 5.4603 1.1482 5.5492 1.3739Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="bj-0g0b_f"/><path class="sf41u5dyp"/><path class="zr5m9kbwl"/><path class="z3w9o1b2x"/></g>`,
		"fallback": "keyline-icons:cursor-sparkles-sharp-two-tone",
	});
}

export default Component;
