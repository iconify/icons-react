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
		"content": `<style>.fcxj9ibwt {
  d: path("M1.7191 4.7593L9.0001 11L1.6508 17.2993M19 19L10 19M15 9L22 9L22 14L15 14ZM16.5 9L16.5 7C16.5 5.8954 17.3954 5 18.5 5C19.6046 5 20.5 5.8954 20.5 7L20.5 9");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.z_schcchg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 9L22 9L22 14L15 14Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="z_schcchg"/><path class="fcxj9ibwt"/></g>`,
		"fallback": "keyline-icons:terminal-lock-sharp-two-tone",
	});
}

export default Component;
