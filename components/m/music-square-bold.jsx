import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/damiv_bfn.css';
import '../../css/w/w49dqcysz.css';
import '../../css/e/e1k1e0bmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="damiv_bfn"/><path class="w49dqcysz"/><path class="e1k1e0bmj"/></g>`,
		"fallback": "fmicon:music-square-bold",
	});
}

export default Component;
