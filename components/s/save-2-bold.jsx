import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n56h_jbbd.css';
import '../../css/n/nxwmr8_hb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n56h_jbbd"/><path class="nxwmr8_hb"/></g>`,
		"fallback": "fmicon:save-2-bold",
	});
}

export default Component;
