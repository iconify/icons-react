import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/drro74rbt.css';
import '../../css/s/srhx_2brb.css';
import '../../css/w/w6vla_bje.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="drro74rbt"/><path class="srhx_2brb"/><path class="w6vla_bje"/></g>`,
		"fallback": "fmicon:buy-crypto-outline",
	});
}

export default Component;
