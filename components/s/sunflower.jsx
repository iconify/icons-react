import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cpimmxfev.css';
import '../../css/z/z5be4sbcv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cpimmxfev"/><path class="z5be4sbcv"/></g>`,
		"fallback": "kubai-line:sunflower",
	});
}

export default Component;
