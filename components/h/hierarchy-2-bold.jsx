import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vqo5a_dfz.css';
import '../../css/b/bxnrejcyt.css';
import '../../css/u/ub2fljlmr.css';
import '../../css/s/sgs_nubta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vqo5a_dfz"/><path class="bxnrejcyt"/><path class="ub2fljlmr"/><path class="sgs_nubta"/></g>`,
		"fallback": "fmicon:hierarchy-2-bold",
	});
}

export default Component;
