import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rm6wqalyr.css';
import '../../css/q/q-5kdllgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rm6wqalyr"/><path class="q-5kdllgs"/></g>`,
		"fallback": "kubai-line:currency-cent",
	});
}

export default Component;
