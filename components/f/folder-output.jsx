import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ivbj4-bzs.css';
import '../../css/x/xnsvfbbzp.css';
import '../../css/u/uoq94bjjo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ivbj4-bzs"/><path class="xnsvfbbzp"/><path class="uoq94bjjo"/></g>`,
		"fallback": "kubai-line:folder-output",
	});
}

export default Component;
