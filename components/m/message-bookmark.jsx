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
		"content": `<style>.zcckub4ml {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M20.0519 15.745C18.2309 17.7194 15.3024 19 12 19C11.1845 19 10.3721 18.9202 9.5808 18.7624L5 21L4.5686 16.353C2.915 14.8839 2 12.9769 2 11C2 6.8517 5.9467 3.4409 11 3.0395M15 4.3119C15 3.5877 15.5877 3 16.3128 3L20.6872 3C21.4123 3 22 3.5877 22 4.3119L22 11.311C22 11.6573 21.6166 11.8662 21.3255 11.679L18.8544 10.3716C18.6383 10.2324 18.3617 10.2324 18.1456 10.3716L15.6745 11.679C15.3834 11.8662 15 11.6573 15 11.311L15 4.3119Z");
}
</style><path class="zcckub4ml"/>`,
		"fallback": "keyline-icons:message-bookmark",
	});
}

export default Component;
