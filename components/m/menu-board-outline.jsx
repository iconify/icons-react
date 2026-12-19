import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/ctmlwr6df.css';
import '../../css/r/r8cftub_v.css';
import '../../css/j/j52heexlu.css';
import '../../css/c/c8q_bhbfv.css';
import '../../css/g/gwyarcdzu.css';
import '../../css/c/crxk41erp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ctmlwr6df"/><path class="r8cftub_v"/><path class="j52heexlu"/><path class="c8q_bhbfv"/><path class="gwyarcdzu"/><path class="crxk41erp"/></g>`,
		"fallback": "fmicon:menu-board-outline",
	});
}

export default Component;
