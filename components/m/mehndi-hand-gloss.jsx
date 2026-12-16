import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/t/t9_1ihbho.css';
import '../../css/c/c7__-c1zp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="t9_1ihbho wm-k"/><path class="c7__-c1zp wm-a"/></g>`,
		"fallback": "withicons:mehndi-hand-gloss",
	});
}

export default Component;
