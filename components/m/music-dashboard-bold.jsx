import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/owglm-b0v.css';
import '../../css/g/gai_qtesb.css';
import '../../css/i/inqyg9bjh.css';
import '../../css/p/p28n9_bck.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="owglm-b0v"/><path class="gai_qtesb"/><path class="inqyg9bjh"/><path class="p28n9_bck"/></g>`,
		"fallback": "fmicon:music-dashboard-bold",
	});
}

export default Component;
