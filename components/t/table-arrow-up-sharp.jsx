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
		"content": `<style>.ekpz4cbab {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 21L3 21L3 3L21 3L21 12M3 9L21 9M3 15L12 15M9 9L9 21M18 22L18 15M14.7071 18.2929L18 15L21.2929 18.2929");
}
</style><path class="ekpz4cbab"/>`,
		"fallback": "keyline-icons:table-arrow-up-sharp",
	});
}

export default Component;
