import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v36xsu3bw.css';
import '../../css/h/h6oe47bnc.css';
import '../../css/d/d1n9thrpc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v36xsu3bw"/><path class="h6oe47bnc"/><path class="d1n9thrpc"/></g>`,
		"fallback": "fmicon:ethereum-classic-etc-bold",
	});
}

export default Component;
