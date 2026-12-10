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
		"content": `<style>.ctocwk6ah {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M19.2854 19.2854C17.6495 21.5365 14.9957 23 12 23C7.0294 23 3 18.9706 3 14C3 11.0043 4.4635 8.3505 6.7146 6.7146ZM19.286 15.0434L10.9566 6.714C10.7691 6.5265 10.6637 6.2721 10.6637 6.0069C10.6637 5.4707 11.0867 5.0299 11.6225 5.0078C11.7477 5.0026 11.8735 5 12 5C16.9706 5 21 9.0294 21 14C21 14.1265 20.9974 14.2523 20.9922 14.3775C20.9701 14.9133 20.5293 15.3363 19.9931 15.3363C19.7279 15.3363 19.4735 15.2309 19.286 15.0434Z");
  stroke: none;
}

.h_trmrhbu {
  d: path("M9 2L15 2M12 2L12 6M17.6569 8.3431L19 7M2 2L22 22");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="ctocwk6ah"/><path class="h_trmrhbu"/></g>`,
		"fallback": "keyline-icons:timer-off-fill",
	});
}

export default Component;
