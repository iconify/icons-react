import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nxni04bwc.css';
import '../../css/s/s6jz997jf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nxni04bwc"/><path class="s6jz997jf"/></g>`,
		"fallback": "fmicon:safe-home-bold",
	});
}

export default Component;
