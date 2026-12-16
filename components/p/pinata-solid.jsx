import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hw0raebpn.css';
import '../../css/w/wvit90b0p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hw0raebpn wm-k"/><path class="wm-a wvit90b0p"/></g>`,
		"fallback": "withicons:pinata-solid",
	});
}

export default Component;
