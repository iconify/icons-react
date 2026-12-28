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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.w0xvvyb-x {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.9998 2.9963C12.552 2.9964 12.9998 3.4441 12.9998 3.9963L12.9998 8.0002C12.9999 9.657 14.343 11.0002 15.9998 11.0002L19.9998 11.0002C20.552 11.0002 20.9997 11.448 20.9998 12.0002L20.9998 20.0002C20.9996 21.6569 19.6566 23.0002 17.9998 23.0002L5.9998 23.0002C4.3431 23.0002 3.0001 21.6569 2.9998 20.0002L2.9998 12.3108L2.6463 12.6106C2.225 12.9675 1.5941 12.9147 1.2371 12.4934C0.8802 12.072 0.932 11.4412 1.3534 11.0842L10.0604 3.7072C10.6197 3.2334 11.3109 2.9963 11.9998 2.9963Z");
  stroke: none;
}

.y327jdb4z {
  d: path("M9 22L9 19C9 17.3431 10.3431 16 12 16C13.6569 16 15 17.3431 15 19L15 22M16 5L22 5M19 2L22 5L19 8");
}
</style><g class="nrj6p8qat"><path class="w0xvvyb-x"/><path class="y327jdb4z"/></g>`,
		"fallback": "keyline-icons:house-arrow-right-duotone",
	});
}

export default Component;
