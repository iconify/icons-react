import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f_cnv1b6z.css';
import '../../css/o/ocp1bobua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f_cnv1b6z"/><path class="ocp1bobua"/></g>`,
		"fallback": "fmicon:profile-bulk",
	});
}

export default Component;
