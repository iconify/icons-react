import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nsp-csl2h.css';
import '../../css/h/htlt03btm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nsp-csl2h"/><path class="htlt03btm"/></g>`,
		"fallback": "fmicon:volume-low-2-outline",
	});
}

export default Component;
