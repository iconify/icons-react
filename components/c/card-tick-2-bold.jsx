import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dkrlzubvx.css';
import '../../css/n/nvnbaebno.css';
import '../../css/i/i0-rlwbgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dkrlzubvx"/><path class="nvnbaebno"/><path class="i0-rlwbgs"/></g>`,
		"fallback": "fmicon:card-tick-2-bold",
	});
}

export default Component;
