import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e9fi-pnhm.css';
import '../../css/w/wx-_a2byt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="e9fi-pnhm"/><path class="wx-_a2byt"/></g>`,
		"fallback": "kubai-line:bookmark-plus",
	});
}

export default Component;
