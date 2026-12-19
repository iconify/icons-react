import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zjodpxgqc.css';
import '../../css/u/uu9_n5l2y.css';
import '../../css/l/lstamub7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zjodpxgqc"/><path class="uu9_n5l2y"/><path class="lstamub7i"/></g>`,
		"fallback": "fmicon:like-shapes-outline",
	});
}

export default Component;
