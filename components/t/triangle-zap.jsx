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
		"content": `<style>.mvfa9_owk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14.4051 4.3921C13.3181 2.536 10.6819 2.536 9.5949 4.3921L2.4006 16.6777C1.2854 18.5822 2.6307 21 4.8057 21L19.1943 21C21.3693 21 22.7146 18.5822 21.5994 16.6777L14.4051 4.3921ZM12.45 9L9.9 13L14.1 13L11.55 17");
}
</style><path class="mvfa9_owk"/>`,
		"fallback": "keyline-icons:triangle-zap",
	});
}

export default Component;
