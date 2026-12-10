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
		"content": `<style>.ltnylwb8p {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 20L3 20L3 4L9.5 4L12 6.5L21 6.5L21 11M14 14L21 14L21 21M14.7071 20.2929L20.8536 14.1464");
}
</style><path class="ltnylwb8p"/>`,
		"fallback": "keyline-icons:folder-arrow-up-right-sharp",
	});
}

export default Component;
