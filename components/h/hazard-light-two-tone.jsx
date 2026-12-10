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
		"content": `<style>.c3enz7bcu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8.7328 3.8869C10.2061 1.3716 13.7947 1.3715 15.268 3.8869L22.4623 16.172C23.9502 18.7134 22.1759 21.9998 19.1947 22.0002L4.8061 22.0002C1.8245 22.0001 0.0502 18.7136 1.5385 16.172Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.wsw9xmbfg {
  d: path("M14.4051 4.3922C13.3181 2.536 10.6819 2.536 9.5949 4.3922L2.4006 16.6777C1.2854 18.5822 2.6307 21 4.8057 21L19.1943 21C21.3693 21 22.7146 18.5822 21.5994 16.6777L14.4051 4.3922ZM12.8629 9.6747L16.271 15.4947C16.6613 16.1613 16.1806 17 15.408 17L8.592 17C7.8194 17 7.3387 16.1613 7.729 15.4947L11.1371 9.6747C11.5233 9.0151 12.4767 9.0151 12.8629 9.6747Z");
}
</style><g class="nrj6p8qat"><path class="c3enz7bcu"/><path class="wsw9xmbfg"/></g>`,
		"fallback": "keyline-icons:hazard-light-two-tone",
	});
}

export default Component;
