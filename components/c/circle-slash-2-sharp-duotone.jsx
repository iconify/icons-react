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

.slqv8gb3b {
  d: path("M1.7071 22.2929L22.2929 1.7071");
}

.u_kkzf73c {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 2C17.5228 2 22 6.4772 22 12C22 17.5228 17.5228 22 12 22C6.4772 22 2 17.5228 2 12C2 6.4772 6.4772 2 12 2Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="u_kkzf73c"/><path class="slqv8gb3b"/></g>`,
		"fallback": "keyline-icons:circle-slash-2-sharp-duotone",
	});
}

export default Component;
