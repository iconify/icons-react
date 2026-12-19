import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sn-vsbczf.css';
import '../../css/p/puzc15bxu.css';
import '../../css/v/vh_i78bsr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sn-vsbczf"/><path class="puzc15bxu"/><path class="vh_i78bsr"/></g>`,
		"fallback": "fmicon:home-trend-up-outline",
	});
}

export default Component;
