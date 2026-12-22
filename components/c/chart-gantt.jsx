import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/k63wq607u.css';
import '../../css/e/e8csnyvwk.css';
import '../../css/o/ojeanztdn.css';
import '../../css/n/nsytcbbpc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="k63wq607u"/><path class="e8csnyvwk"/><path class="ojeanztdn"/><path class="nsytcbbpc"/></g>`,
		"fallback": "matita:chart-gantt",
	});
}

export default Component;
