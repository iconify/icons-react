import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l_j1t-z8p.css';
import '../../css/n/nn7q_fbyp.css';
import '../../css/f/ffga_qbmv.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l_j1t-z8p"/><path class="nn7q_fbyp"/><path class="ffga_qbmv"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:percentage-circle-outline",
	});
}

export default Component;
