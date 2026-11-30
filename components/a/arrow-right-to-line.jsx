import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/eugqk4bjh.css';
import '../../css/n/nmlgh6bzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="eugqk4bjh"/><path class="nmlgh6bzw"/></g>`,
		"fallback": "kubai-line:arrow-right-to-line",
	});
}

export default Component;
