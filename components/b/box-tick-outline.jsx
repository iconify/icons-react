import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/to37xebmg.css';
import '../../css/u/u7an3_03p.css';
import '../../css/x/x3d8p9fpz.css';
import '../../css/g/gq3-2nb4o.css';
import '../../css/m/me_ed-bkf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="to37xebmg"/><path class="u7an3_03p"/><path class="x3d8p9fpz"/><path class="gq3-2nb4o"/><path class="me_ed-bkf"/></g>`,
		"fallback": "fmicon:box-tick-outline",
	});
}

export default Component;
