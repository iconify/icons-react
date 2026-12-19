import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/h/hr-c0fbim.css';
import '../../css/a/ax34zlq4r.css';
import '../../css/b/biwl0zb5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="hr-c0fbim"/><path class="ax34zlq4r"/><path class="biwl0zb5q"/></g>`,
		"fallback": "fmicon:discount-circle-outline",
	});
}

export default Component;
