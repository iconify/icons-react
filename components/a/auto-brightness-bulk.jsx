import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jpzr0ob4k.css';
import '../../css/t/tnteunbbr.css';
import '../../css/g/gkbnwz1wa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jpzr0ob4k"/><path class="tnteunbbr"/><path class="gkbnwz1wa"/></g>`,
		"fallback": "fmicon:auto-brightness-bulk",
	});
}

export default Component;
