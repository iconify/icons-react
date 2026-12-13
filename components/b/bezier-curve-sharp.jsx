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
		"content": `<style>.m_04jy4qi {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 22L3 17C3 14.2386 5.2386 12 8 12M16 12C18.7614 12 21 9.7614 21 7L21 2M12 8L16 12L12 16L8 12L12 8Z");
}
</style><path class="m_04jy4qi"/>`,
		"fallback": "keyline-icons:bezier-curve-sharp",
	});
}

export default Component;
