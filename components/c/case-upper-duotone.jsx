import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zp_23v7-n.css';
import '../../css/b/b849-rb4p.css';
import '../../css/r/r1o_o7-oo.css';
import '../../css/u/uszt9v5qa.css';
import '../../css/j/j1a2c8bwj.css';
import '../../css/d/dhjxaem7f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zp_23v7-n"/><path class="b849-rb4p"/><path class="r1o_o7-oo"/><path class="uszt9v5qa"/><path class="j1a2c8bwj"/><path class="dhjxaem7f"/></g>`,
		"fallback": "kineticons:case-upper-duotone",
	});
}

export default Component;
