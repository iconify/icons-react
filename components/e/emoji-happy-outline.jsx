import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/u/uvm_8hixw.css';
import '../../css/v/v26t-dqop.css';
import '../../css/b/bxjbw0bcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="uvm_8hixw"/><path class="v26t-dqop"/><path class="bxjbw0bcp"/></g>`,
		"fallback": "fmicon:emoji-happy-outline",
	});
}

export default Component;
