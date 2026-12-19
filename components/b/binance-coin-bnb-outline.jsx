import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ik-lf3bxx.css';
import '../../css/e/e6bmx7b-f.css';
import '../../css/v/vk07pobiv.css';
import '../../css/a/azuepnb0x.css';
import '../../css/r/r5h6cvbsq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ik-lf3bxx"/><path class="e6bmx7b-f"/><path class="vk07pobiv"/><path class="azuepnb0x"/><path class="r5h6cvbsq"/></g>`,
		"fallback": "fmicon:binance-coin-bnb-outline",
	});
}

export default Component;
