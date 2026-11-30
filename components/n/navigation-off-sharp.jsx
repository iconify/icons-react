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
		"content": `<style>.zia-snbqm {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M19 19L12 16.8739L5 19L9.6667 9.6667M11.0347 6.9306L12 5L14.0014 9.0029M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="zia-snbqm"/>`,
		"fallback": "keyline-icons:navigation-off-sharp",
	});
}

export default Component;
