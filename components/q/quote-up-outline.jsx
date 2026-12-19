import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h-e7xbzdh.css';
import '../../css/q/qk4nl6bac.css';
import '../../css/m/mzvffr2yi.css';
import '../../css/v/vamvngf3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h-e7xbzdh"/><path class="qk4nl6bac"/><path class="mzvffr2yi"/><path class="vamvngf3s"/></g>`,
		"fallback": "fmicon:quote-up-outline",
	});
}

export default Component;
