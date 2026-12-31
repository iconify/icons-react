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
		"content": `<style>.dmy4-cc8h {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 1L22 1C22.5523 1 23 1.4477 23 2L23 10C23 10.5523 22.5523 11 22 11L11 11L11 18C11 18.5523 10.5523 19 10 19L2 19C1.4477 19 1 18.5523 1 18L1 2C1 1.4477 1.4477 1 2 1Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.isvljmhaa {
  d: path("M11 18L2 18L2 2L22 2L22 11M2 5L11.2929 9C11.7154 9.2817 12.2846 9.2817 12.7071 9L22 5M17.8154 14.5229C17.8466 14.4485 17.9194 14.4 18 14.4C18.0807 14.4 18.1534 14.4485 18.1846 14.5229L19.195 16.9424L21.8159 17.1516C21.9198 17.1599 22 17.2467 22 17.351C22 17.4095 21.9743 17.4651 21.9298 17.5031L19.9336 19.2061L20.5438 21.7534C20.5474 21.7686 20.5492 21.7843 20.5492 21.8C20.5492 21.9105 20.4597 22 20.3492 22C20.3126 22 20.2766 21.9899 20.2453 21.9709L18 20.6051L15.7547 21.9709C15.7234 21.9899 15.6874 22 15.6508 22C15.5403 22 15.4508 21.9105 15.4508 21.8C15.4508 21.7843 15.4526 21.7686 15.4563 21.7534L16.0665 19.2061L14.0702 17.5031C14.0257 17.4651 14 17.4095 14 17.351C14 17.2467 14.0802 17.1599 14.1841 17.1516L16.805 16.9424Z");
}
</style><g class="gp_8x1bzb"><path class="dmy4-cc8h"/><path class="isvljmhaa"/></g>`,
		"fallback": "keyline-icons:mail-star-sharp-two-tone",
	});
}

export default Component;
