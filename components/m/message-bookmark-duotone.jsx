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

.xvme72jqr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20.7882 16.4285C18.7429 18.6319 15.4983 20 12 20C11.2351 20 10.4723 19.9337 9.7236 19.8047L5.4385 21.8984C5.1434 22.0425 4.7961 22.0329 4.5098 21.8721C4.2235 21.7112 4.0344 21.4197 4.0039 21.0928L3.6084 16.8252C1.9521 15.2269 1 13.1718 1 11C1 6.1534 5.526 2.4808 10.9192 2.0437C10.9461 2.0412 10.973 2.0401 11 2.0401C11.5523 2.0401 12 2.4878 12 3.0401C12 3.0401 12 3.0401 12 3.0401L12 11.7446C12 13.4015 13.3431 14.7446 15 14.7446L20.0515 14.7446C20.6038 14.7446 21.0515 15.1923 21.0515 15.7446C21.0515 15.997 20.9561 16.24 20.7882 16.4285Z");
  stroke: none;
}

.yyvui2b7l {
  d: path("M15 4.3119C15 3.5877 15.5877 3 16.3128 3L20.6872 3C21.4123 3 22 3.5877 22 4.3119L22 11.311C22 11.6573 21.6166 11.8662 21.3255 11.679L18.8544 10.3716C18.6383 10.2324 18.3617 10.2324 18.1456 10.3716L15.6745 11.679C15.3834 11.8662 15 11.6573 15 11.311L15 4.3119Z");
}
</style><g class="nrj6p8qat"><path class="xvme72jqr"/><path class="yyvui2b7l"/></g>`,
		"fallback": "keyline-icons:message-bookmark-duotone",
	});
}

export default Component;
