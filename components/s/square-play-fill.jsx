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
		"content": `<style>.scvqd3bzv {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M2 6C2 3.790861 3.790861 2 6 2L18 2C20.209139 2 22 3.790861 22 6L22 18C22 20.209139 20.209139 22 18 22L6 22C3.790861 22 2 20.209139 2 18ZM7.4627 9.1055C7.4627 7.5347 9.1906 6.577 10.5227 7.4095L15.8323 10.728C16.7723 11.3155 16.7723 12.6845 15.8323 13.272L10.5227 16.5905C9.1906 17.423 7.4627 16.4653 7.4627 14.8945Z");
}
</style><path clip-rule="evenodd" class="scvqd3bzv"/>`,
		"fallback": "keyline-icons:square-play-fill",
	});
}

export default Component;
