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
		"content": `<style>.zha7ifpla {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 4C18.4183 4 22 7.5817 22 12C22 16.4183 18.4183 20 14 20L12 20L12 4ZM1 7L9 7M1 12L9 12M1 17L9 17");
}
</style><path class="zha7ifpla"/>`,
		"fallback": "keyline-icons:headlight-sharp",
	});
}

export default Component;
