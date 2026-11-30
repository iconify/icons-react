import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rqxy8wb_o.css';
import '../../css/c/caclo1bly.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rqxy8wb_o"/><path class="caclo1bly"/></g>`,
		"fallback": "kubai-line:dna",
	});
}

export default Component;
