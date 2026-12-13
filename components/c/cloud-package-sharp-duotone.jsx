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

.hu30-abdq {
  stroke-opacity: 0.4;
  d: path("M3.2986 15.9844L3 15.6458C2.3556 14.915 2 13.9743 2 13C2 10.7909 3.7909 9 6 9C6 5.6863 8.6863 3 12 3C15.3137 3 18 5.6863 18 9C20.2091 9 22 10.7909 22 13C22 13.9743 21.6444 14.915 21 15.6458L20.7014 15.9844");
}

.i2me8eb5b {
  d: path("M12 11.738L17 14.118L17 18.618L12 20.998L7 18.618L7 14.118Z");
}

.w0lz2b07p {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12 11.738L17 14.118L17 18.618L12 20.998L7 18.618L7 14.118ZM11 17.2381L6.5578 15.0331L7.447 13.2417L12 15.5016L16.553 13.2417L17.4422 15.0331L13 17.2381L13 21L11 21L11 17.2381Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="hu30-abdq"/><path clip-rule="evenodd" class="w0lz2b07p"/><path class="i2me8eb5b"/></g>`,
		"fallback": "keyline-icons:cloud-package-sharp-duotone",
	});
}

export default Component;
