import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/m/m5y5yle_s.css';
import '../../css/q/qdt906byc.css';
import '../../css/d/dm07vbbxq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="m5y5yle_s"/><path class="qdt906byc"/><path class="dm07vbbxq"/></g>`,
		"fallback": "fmicon:emoji-sad-outline",
	});
}

export default Component;
