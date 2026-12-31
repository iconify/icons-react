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

.uecn1lb3p {
  fill: currentColor;
  d: path("M5.5492 15.3739L6.4196 17.5804L8.6261 18.4508C8.8518 18.5397 9 18.7576 9 19C9 19.2424 8.8518 19.4603 8.6261 19.5492L6.4196 20.4196L5.5492 22.6261C5.4603 22.8518 5.2424 23 5 23C4.7576 23 4.5397 22.8518 4.4508 22.6261L3.5804 20.4196L1.3739 19.5492C1.1482 19.4603 1 19.2424 1 19C1 18.7576 1.1482 18.5397 1.3739 18.4508L3.5804 17.5804L4.4508 15.3739C4.5397 15.1482 4.7576 15 5 15C5.2424 15 5.4603 15.1482 5.5492 15.3739Z");
  stroke: none;
}

.v2fd_6jji {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 12L8 2C8 1.4477 8.4477 1 9 1L21 1C21.5523 1 22 1.4477 22 2L22 12Z");
  stroke: none;
}

.xiz9m6i5o {
  d: path("M7 12L22 12L22 16L16.8 16L18 22L12 22L13.2 16L10 16M13 1L13 7M17 1L17 9");
}

.yi60a7rxp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.8433 6.2337L4.3873 7.6127L5.7663 8.1567C5.9074 8.2123 6 8.3485 6 8.5C6 8.6515 5.9074 8.7877 5.7663 8.8433L4.3873 9.3873L3.8433 10.7663C3.7877 10.9074 3.6515 11 3.5 11C3.3485 11 3.2123 10.9074 3.1567 10.7663L2.6127 9.3873L1.2337 8.8433C1.0926 8.7877 1 8.6515 1 8.5C1 8.3485 1.0926 8.2123 1.2337 8.1567L2.6127 7.6127L3.1567 6.2337C3.2123 6.0926 3.3485 6 3.5 6C3.6515 6 3.7877 6.0926 3.8433 6.2337Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="v2fd_6jji"/><path class="xiz9m6i5o"/><path class="uecn1lb3p"/><path class="yi60a7rxp"/></g>`,
		"fallback": "keyline-icons:paintbrush-sparkles-sharp-duotone",
	});
}

export default Component;
