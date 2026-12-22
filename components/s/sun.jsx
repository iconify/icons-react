import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wdeubbzzt.css';
import '../../css/x/xv5x0qbte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wdeubbzzt"/><path class="xv5x0qbte"/></g>`,
		"fallback": "kubai-line:sun",
	});
}

export default Component;
