import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m4wlcoikb.css';
import '../../css/j/j55plsb8f.css';
import '../../css/l/lrp0lacld.css';
import '../../css/j/j95mdjblc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m4wlcoikb"/><path class="j55plsb8f"/><path class="lrp0lacld"/><path class="j95mdjblc"/></g>`,
		"fallback": "fmicon:money-outline",
	});
}

export default Component;
