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
		"content": `<style>.ad2fokbyq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14.4051 4.3922C13.3181 2.536 10.6819 2.536 9.5949 4.3922L2.4006 16.6777C1.2854 18.5822 2.6307 21 4.8057 21L19.1943 21C21.3693 21 22.7146 18.5822 21.5994 16.6777L14.4051 4.3922ZM12.8629 9.6747L16.271 15.4947C16.6613 16.1613 16.1806 17 15.408 17L8.592 17C7.8194 17 7.3387 16.1613 7.729 15.4947L11.1371 9.6747C11.5233 9.0151 12.4767 9.0151 12.8629 9.6747Z");
}
</style><path class="ad2fokbyq"/>`,
		"fallback": "keyline-icons:hazard-light",
	});
}

export default Component;
