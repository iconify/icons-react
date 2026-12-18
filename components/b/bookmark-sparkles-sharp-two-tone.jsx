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

.labvcqs1r {
  d: path("M20 11L20 22L12 18.4223L4 22L4 2L11 2");
}

.w866cac3g {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.3433 8.7337L10.8873 10.1127L12.2663 10.6567C12.4074 10.7123 12.5 10.8485 12.5 11C12.5 11.1515 12.4074 11.2877 12.2663 11.3433L10.8873 11.8873L10.3433 13.2663C10.2877 13.4074 10.1515 13.5 10 13.5C9.8485 13.5 9.7123 13.4074 9.6567 13.2663L9.1127 11.8873L7.7337 11.3433C7.5926 11.2877 7.5 11.1515 7.5 11C7.5 10.8485 7.5926 10.7123 7.7337 10.6567L9.1127 10.1127L9.6567 8.7337C9.7123 8.5926 9.8485 8.5 10 8.5C10.1515 8.5 10.2877 8.5926 10.3433 8.7337Z");
  stroke: none;
}

.zyunx4bxp {
  fill: currentColor;
  d: path("M17.5492 1.3739L18.4196 3.5804L20.6261 4.4508C20.8518 4.5397 21 4.7576 21 5C21 5.2424 20.8518 5.4603 20.6261 5.5492L18.4196 6.4196L17.5492 8.6261C17.4603 8.8518 17.2424 9 17 9C16.7576 9 16.5397 8.8518 16.4508 8.6261L15.5804 6.4196L13.3739 5.5492C13.1482 5.4603 13 5.2424 13 5C13 4.7576 13.1482 4.5397 13.3739 4.4508L15.5804 3.5804L16.4508 1.3739C16.5397 1.1482 16.7576 1 17 1C17.2424 1 17.4603 1.1482 17.5492 1.3739Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="labvcqs1r"/><path class="zyunx4bxp"/><path class="w866cac3g"/></g>`,
		"fallback": "keyline-icons:bookmark-sparkles-sharp-two-tone",
	});
}

export default Component;
