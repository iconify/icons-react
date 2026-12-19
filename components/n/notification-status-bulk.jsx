import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bxnrejcyt.css';
import '../../css/b/b_ei6zb_z.css';
import '../../css/e/ea8_x_f2x.css';
import '../../css/m/m9koymp5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bxnrejcyt"/><path class="b_ei6zb_z"/><path class="ea8_x_f2x"/><path class="m9koymp5j"/></g>`,
		"fallback": "fmicon:notification-status-bulk",
	});
}

export default Component;
