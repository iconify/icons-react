import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/z/zkv3468wj.css';
import '../../css/f/fi2zoub2k.css';
import '../../css/f/fxe_t0j1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="zkv3468wj"/><path class="fi2zoub2k"/><path class="fxe_t0j1y"/></g>`,
		"fallback": "fmicon:send-sqaure-2-outline",
	});
}

export default Component;
