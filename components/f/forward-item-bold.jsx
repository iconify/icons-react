import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jep4qc45u.css';
import '../../css/h/hnvnrpmut.css';
import '../../css/q/qignhgb-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jep4qc45u"/><path class="hnvnrpmut"/><path class="qignhgb-d"/></g>`,
		"fallback": "fmicon:forward-item-bold",
	});
}

export default Component;
