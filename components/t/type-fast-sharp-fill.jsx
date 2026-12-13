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
		"content": `<style>.u4affyo_t {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 7L9 3L21 3L21 7M15 3L15 21M11 21L19 21M2 11L12 11M5 16L12 16");
}
</style><path class="u4affyo_t"/>`,
		"fallback": "keyline-icons:type-fast-sharp-fill",
	});
}

export default Component;
