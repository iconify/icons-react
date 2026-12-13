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

.i787-pb0p {
  fill: currentColor;
  d: path("M12.0492 15.3739L12.9196 17.5804L15.1261 18.4508C15.3518 18.5397 15.5 18.7576 15.5 19C15.5 19.2424 15.3518 19.4603 15.1261 19.5492L12.9196 20.4196L12.0492 22.6261C11.9603 22.8518 11.7424 23 11.5 23C11.2576 23 11.0397 22.8518 10.9508 22.6261L10.0804 20.4196L7.8739 19.5492C7.6482 19.4603 7.5 19.2424 7.5 19C7.5 18.7576 7.6482 18.5397 7.8739 18.4508L10.0804 17.5804L10.9508 15.3739C11.0397 15.1482 11.2576 15 11.5 15C11.7424 15 11.9603 15.1482 12.0492 15.3739Z");
  stroke: none;
}

.k6tsawspk {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20.8433 17.2337L21.3873 18.6127L22.7663 19.1567C22.9074 19.2123 23 19.3485 23 19.5C23 19.6515 22.9074 19.7877 22.7663 19.8433L21.3873 20.3873L20.8433 21.7663C20.7877 21.9074 20.6515 22 20.5 22C20.3485 22 20.2123 21.9074 20.1567 21.7663L19.6127 20.3873L18.2337 19.8433C18.0926 19.7877 18 19.6515 18 19.5C18 19.3485 18.0926 19.2123 18.2337 19.1567L19.6127 18.6127L20.1567 17.2337C20.2123 17.0926 20.3485 17 20.5 17C20.6515 17 20.7877 17.0926 20.8433 17.2337Z");
  stroke: none;
}

.pj7ho7bfq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M22 12L2 2L3.8856 12Z");
  stroke: none;
}

.znmg3kb4h {
  d: path("M4.8881 20.556L2 22L3.8856 12L2 2L22 12L15.8393 15.0804M3.8856 12L22 12");
}
</style><g class="gp_8x1bzb"><path class="pj7ho7bfq"/><path class="znmg3kb4h"/><path class="i787-pb0p"/><path class="k6tsawspk"/></g>`,
		"fallback": "keyline-icons:send-horizontal-sparkles-sharp-two-tone",
	});
}

export default Component;
