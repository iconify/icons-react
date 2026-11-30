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
		"content": `<style>.kdrotvp8n {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M19.8987 19.8987C19.4909 21.6751 17.9002 23 16 23L8 23C5.7908 23 4 21.2092 4 19L4 5C4 4.691 4.035 4.3902 4.1013 4.1013ZM18.2929 14.0503L6.9672 2.7246C6.7862 2.5437 6.6743 2.2937 6.6743 2.0175C6.6743 1.5043 7.0608 1.0814 7.5587 1.0241C7.7036 1.0082 7.8508 1 8 1L16 1C18.2092 1 20 2.7908 20 5L20 13.3431C20 13.8954 19.5523 14.3431 19 14.3431C18.7239 14.3431 18.4739 14.2312 18.2929 14.0503Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tug_qqbim {
  d: path("M19 19C19 20.6569 17.6569 22 16 22L8 22C6.3431 22 5 20.6569 5 19L5 5M15 15C15 16.6569 13.6569 18 12 18C10.3431 18 9 16.6569 9 15C9 13.3431 10.3431 12 12 12M2 2L22 22");
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="kdrotvp8n"/><path class="tug_qqbim"/></g>`,
		"fallback": "keyline-icons:speaker-off-two-tone",
	});
}

export default Component;
