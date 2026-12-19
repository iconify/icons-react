import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lsyrw9bhq.css';
import '../../css/v/v7wxnvbzt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lsyrw9bhq"/><path class="v7wxnvbzt"/></g>`,
		"fallback": "fmicon:wallet-money-bold",
	});
}

export default Component;
