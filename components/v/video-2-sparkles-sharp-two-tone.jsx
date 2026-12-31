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
		"content": `<style>.f2c_i-yff {
  fill: currentColor;
  d: path("M5.5492 14.3739L6.4196 16.5804L8.6261 17.4508C8.8518 17.5397 9 17.7576 9 18C9 18.2424 8.8518 18.4603 8.6261 18.5492L6.4196 19.4196L5.5492 21.6261C5.4603 21.8518 5.2424 22 5 22C4.7576 22 4.5397 21.8518 4.4508 21.6261L3.5804 19.4196L1.3739 18.5492C1.1482 18.4603 1 18.2424 1 18C1 17.7576 1.1482 17.5397 1.3739 17.4508L3.5804 16.5804L4.4508 14.3739C4.5397 14.1482 4.7576 14 5 14C5.2424 14 5.4603 14.1482 5.5492 14.3739Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.q51te6vfx {
  d: path("M2 12L2 3L17 3L17 15L11 15M17 7L22 4.5L22 13.5L17 11");
}

.zoq0m1bbd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17 7L22 4.5L22 13.5L17 11Z");
  stroke: none;
}

.zzqgx-_3m {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8.8433 9.2337L9.3873 10.6127L10.7663 11.1567C10.9074 11.2123 11 11.3485 11 11.5C11 11.6515 10.9074 11.7877 10.7663 11.8433L9.3873 12.3873L8.8433 13.7663C8.7877 13.9074 8.6515 14 8.5 14C8.3485 14 8.2123 13.9074 8.1567 13.7663L7.6127 12.3873L6.2337 11.8433C6.0926 11.7877 6 11.6515 6 11.5C6 11.3485 6.0926 11.2123 6.2337 11.1567L7.6127 10.6127L8.1567 9.2337C8.2123 9.0926 8.3485 9 8.5 9C8.6515 9 8.7877 9.0926 8.8433 9.2337Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="zoq0m1bbd"/><path class="q51te6vfx"/><path class="f2c_i-yff"/><path class="zzqgx-_3m"/></g>`,
		"fallback": "keyline-icons:video-2-sparkles-sharp-two-tone",
	});
}

export default Component;
