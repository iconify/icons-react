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
		"content": `<style>.hvj5-bv-q {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M20 8C20 8.5523 19.5523 9 19 9C18.4477 9 18 8.5523 18 8C18 7.4477 18.4477 7 19 7C19.5523 7 20 7.4477 20 8Z");
  stroke: none;
}

.n-rlc3bsc {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12.9998 2.9963C13.552 2.9965 13.9998 3.4441 13.9998 3.9963L13.9998 8.0002C13.9999 9.657 15.343 11.0002 16.9998 11.0002L20.9998 11.0002C21.552 11.0003 21.9997 11.4481 21.9998 12.0002L21.9998 20.0002C21.9996 21.6568 20.6565 23.0001 18.9998 23.0002L16.9998 23.0002L16.9998 19.0002C16.9998 16.7911 15.2089 15.0002 12.9998 15.0002C10.7907 15.0002 8.9998 16.7911 8.9998 19.0002L8.9998 23.0002L6.9998 23.0002C5.3431 23.0002 4.0001 21.6569 3.9998 20.0002L3.9998 12.3108L3.6463 12.6106C3.225 12.9674 2.5941 12.9146 2.2371 12.4934C1.8802 12.072 1.932 11.4412 2.3534 11.0842L11.0604 3.7072C11.6197 3.2334 12.3109 2.9963 12.9998 2.9963Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.wcp0pn1ll {
  d: path("M19 2L19 4");
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="n-rlc3bsc"/><path class="wcp0pn1ll"/><path clip-rule="evenodd" class="hvj5-bv-q"/></g>`,
		"fallback": "keyline-icons:house-alert-fill",
	});
}

export default Component;
