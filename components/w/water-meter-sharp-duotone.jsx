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

.qtgnofbsk {
  d: path("M12.1 10.4L15.7929 6.7071");
}

.sbuukusad {
  stroke-opacity: 0.4;
  d: path("M4.6392 18.785L4.3396 18.4279C2.8283 16.6269 2 14.351 2 12C2 6.4772 6.4772 2 12 2C17.5228 2 22 6.4772 22 12C22 14.351 21.1717 16.6269 19.6604 18.4279L19.3608 18.785");
}

.y7zbvcckf {
  fill: currentColor;
  d: path("M14.8284 21.8284C14.1057 22.5512 13.1043 23 12 23C9.7908 23 8 21.2092 8 19C8 18.1346 8.2807 17.2924 8.8 16.6L11.2 13.4C11.3889 13.1482 11.6852 13 12 13C12.3148 13 12.6111 13.1482 12.8 13.4L15.2 16.6C15.7193 17.2924 16 18.1346 16 19C16 20.1043 15.5512 21.1057 14.8284 21.8284Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="sbuukusad"/><path class="qtgnofbsk"/><path class="y7zbvcckf"/></g>`,
		"fallback": "keyline-icons:water-meter-sharp-duotone",
	});
}

export default Component;
