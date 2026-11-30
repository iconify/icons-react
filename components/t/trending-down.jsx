import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g41l-nqgf.css';
import '../../css/f/fmtri5bok.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="g41l-nqgf"/><path class="fmtri5bok"/></g>`,
		"fallback": "kubai-line:trending-down",
	});
}

export default Component;
