import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cxn_xp04u.css';
import '../../css/i/i_k4w9bvv.css';
import '../../css/g/ga8cr0bfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cxn_xp04u"/><path class="i_k4w9bvv"/><path class="ga8cr0bfm"/></g>`,
		"fallback": "fmicon:security-card-bold",
	});
}

export default Component;
