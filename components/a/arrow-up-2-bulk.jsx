import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/leyy-lkuj.css';
import '../../css/i/iel9s5i6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="leyy-lkuj"/><path class="iel9s5i6n"/></g>`,
		"fallback": "fmicon:arrow-up-2-bulk",
	});
}

export default Component;
