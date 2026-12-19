import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n-45qhjfv.css';
import '../../css/c/czc8vf-dq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n-45qhjfv"/><path class="czc8vf-dq"/></g>`,
		"fallback": "fmicon:quant-qnt-bold",
	});
}

export default Component;
