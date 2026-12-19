import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/rubjgdw4n.css';
import '../../css/y/yu-s_wjlz.css';
import '../../css/x/xdtx77bfb.css';
import '../../css/t/t5pu60zax.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="rubjgdw4n"/><path class="yu-s_wjlz"/></g><path class="xdtx77bfb"/><path class="t5pu60zax"/></g>`,
		"fallback": "fmicon:line-arrow-down-duotone",
	});
}

export default Component;
