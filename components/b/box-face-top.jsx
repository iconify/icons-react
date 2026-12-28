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
		"content": `<style>.npsjhfbdt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.1236 2.2022C11.6768 1.9326 12.3232 1.9326 12.8764 2.2022L21.4382 6.3761C22.1873 6.7413 22.1873 7.8087 21.4382 8.1739L12.4382 12.5614C12.1616 12.6962 11.8384 12.6962 11.5618 12.5614L2.5618 8.1739C1.8127 7.8087 1.8127 6.7413 2.5618 6.3761ZM2 12.35L2 15.9263C2 16.6786 2.4221 17.3672 3.0925 17.7086L11.0925 21.7822C11.6627 22.0726 12.3373 22.0726 12.9075 21.7822L20.9075 17.7086C21.5779 17.3672 22 16.6786 22 15.9263L22 12.35M12 16.6625L12 22");
}
</style><path class="npsjhfbdt"/>`,
		"fallback": "keyline-icons:box-face-top",
	});
}

export default Component;
