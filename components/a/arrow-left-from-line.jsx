import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/st--gpbky.css';
import '../../css/i/ikp9ztbtt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="st--gpbky"/><path class="ikp9ztbtt"/></g>`,
		"fallback": "kubai-line:arrow-left-from-line",
	});
}

export default Component;
