import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uxuvs8bmc.css';
import '../../css/f/fyvtux-mk.css';
import '../../css/k/k9_i_vbns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uxuvs8bmc"/><path class="fyvtux-mk"/><path class="k9_i_vbns"/></g>`,
		"fallback": "fmicon:coin-2-bulk",
	});
}

export default Component;
