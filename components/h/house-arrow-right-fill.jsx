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
		"content": `<style>.bmzm7obul {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M11.9998 2.9963C12.552 2.9965 12.9998 3.4441 12.9998 3.9963L12.9998 8.0002C12.9999 9.657 14.343 11.0002 15.9998 11.0002L19.9998 11.0002C20.552 11.0003 20.9997 11.4481 20.9998 12.0002L20.9998 20.0002C20.9996 21.6568 19.6565 23.0001 17.9998 23.0002L15.9998 23.0002L15.9998 19.0002C15.9998 16.7911 14.2089 15.0002 11.9998 15.0002C9.7907 15.0002 7.9998 16.7911 7.9998 19.0002L7.9998 23.0002L5.9998 23.0002C4.3431 23.0002 3.0001 21.6569 2.9998 20.0002L2.9998 12.3108L2.6463 12.6106C2.225 12.9674 1.5941 12.9146 1.2371 12.4934C0.8802 12.072 0.932 11.4412 1.3534 11.0842L10.0604 3.7072C10.6197 3.2334 11.3109 2.9963 11.9998 2.9963Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.w74z78bpv {
  d: path("M16 5L22 5M19 2L22 5L19 8");
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="bmzm7obul"/><path class="w74z78bpv"/></g>`,
		"fallback": "keyline-icons:house-arrow-right-fill",
	});
}

export default Component;
