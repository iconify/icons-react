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
		"content": `<style>.z8m_lo87u {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 2.4142L2 16.0001L5 16M16 5L16.0001 2L6.6569 2M21.5858 22L8 22L8 8M12.6569 8L22 8L22 17.3431M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="z8m_lo87u"/>`,
		"fallback": "keyline-icons:copy-off-sharp",
	});
}

export default Component;
