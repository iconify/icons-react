import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gv8koqs_p.css';
import '../../css/j/j_u_be4po.css';
import '../../css/s/so1yzo62y.css';
import '../../css/a/a2bssgbwd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="gv8koqs_p"/><path class="j_u_be4po"/><path class="so1yzo62y"/><path class="a2bssgbwd"/></g>`,
		"fallback": "kubai-line:radiation",
	});
}

export default Component;
