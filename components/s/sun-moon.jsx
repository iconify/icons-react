import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/eoel9ys2s.css';
import '../../css/u/uj7l0zkpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="eoel9ys2s"/><path class="uj7l0zkpd"/></g>`,
		"fallback": "kubai-line:sun-moon",
	});
}

export default Component;
