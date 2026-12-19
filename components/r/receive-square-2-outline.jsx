import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/m/mywskmbwh.css';
import '../../css/t/ta5hjn84y.css';
import '../../css/f/fxe_t0j1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="mywskmbwh"/><path class="ta5hjn84y"/><path class="fxe_t0j1y"/></g>`,
		"fallback": "fmicon:receive-square-2-outline",
	});
}

export default Component;
