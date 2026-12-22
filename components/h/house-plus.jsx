import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qwwonpz_w.css';
import '../../css/f/fp43d_bcm.css';
import '../../css/q/qn_fycbck.css';
import '../../css/f/fqta17b_i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="qwwonpz_w"/><path class="fp43d_bcm"/><path class="qn_fycbck"/><path class="fqta17b_i"/></g>`,
		"fallback": "matita:house-plus",
	});
}

export default Component;
