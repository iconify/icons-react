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
		"content": `<style>.lehd_wa6p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.458 11.7208C11.7908 11.8922 12 12.2353 12 12.6097L12 20.9986C12 21.7607 11.1816 22.2427 10.5151 21.8731L3.0302 17.7235C2.3945 17.371 2 16.7013 2 15.9743L2 8.4879C2 7.7392 2.7925 7.256 3.458 7.5989ZM6.3927 4.6109L11.0925 2.2178C11.6627 1.9274 12.3373 1.9274 12.9075 2.2178L20.9075 6.2914C21.5779 6.6328 22 7.3214 22 8.0737L22 15.9743C22 16.7013 21.6055 17.371 20.9698 17.7235L16 20.4787M15.5558 10.168L21.6916 7.0066");
}
</style><path class="lehd_wa6p"/>`,
		"fallback": "keyline-icons:box-face-left",
	});
}

export default Component;
