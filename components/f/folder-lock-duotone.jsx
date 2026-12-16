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
		"content": `<style>.jsuganbbr {
  fill: currentColor;
  d: path("M13 16C13 14.8954 13.8954 14 15 14L20 14C21.1046 14 22 14.8954 22 16L22 19C22 20.1046 21.1046 21 20 21L15 21C13.8954 21 13 20.1046 13 19L13 16Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.r_enjywru {
  d: path("M15.5 15L15.5 13C15.5 11.8954 16.3954 11 17.5 11C18.6046 11 19.5 11.8954 19.5 13L19.5 15");
}

.xujrnqbhv {
  stroke-opacity: 0.4;
  d: path("M10 20L6 20C4.3431 20 3 18.6569 3 17L3 7C3 5.3431 4.3431 4 6 4L8.6716 4C9.202 4 9.7107 4.2107 10.0858 4.5858L11.4142 5.9142C11.7893 6.2893 12.298 6.5 12.8284 6.5L18 6.5C18.9328 6.5 19.7662 6.9257 20.3167 7.5953");
}
</style><g class="nrj6p8qat"><path class="xujrnqbhv"/><path class="jsuganbbr"/><path class="r_enjywru"/></g>`,
		"fallback": "keyline-icons:folder-lock-duotone",
	});
}

export default Component;
