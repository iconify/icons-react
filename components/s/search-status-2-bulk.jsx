import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ez8y7mbwl.css';
import '../../css/h/hzxdzgbrd.css';
import '../../css/x/xbudu6g2x.css';
import '../../css/d/d58xes95r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ez8y7mbwl"/><path class="hzxdzgbrd"/><path class="xbudu6g2x"/><path class="d58xes95r"/></g>`,
		"fallback": "fmicon:search-status-2-bulk",
	});
}

export default Component;
