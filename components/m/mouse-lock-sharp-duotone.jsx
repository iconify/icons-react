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
		"content": `<style>.db5ywxb9l {
  stroke-opacity: 0.4;
  d: path("M7.2 18.6C6.4211 17.5614 6 16.2982 6 15L6 9C6 5.6863 8.6863 3 12 3C15.3137 3 18 5.6863 18 9M12 6L12 9");
}

.dgbmh5tuj {
  fill: currentColor;
  d: path("M11 16L18 16L18 21L11 21Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rzb-dse1i {
  d: path("M11 16L18 16L18 21L11 21ZM12.5 16L12.5 14C12.5 12.8954 13.3954 12 14.5 12C15.6046 12 16.5 12.8954 16.5 14L16.5 16");
}
</style><g class="gp_8x1bzb"><path class="db5ywxb9l"/><path class="dgbmh5tuj"/><path class="rzb-dse1i"/></g>`,
		"fallback": "keyline-icons:mouse-lock-sharp-duotone",
	});
}

export default Component;
