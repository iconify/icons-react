import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/c2vqpoq4q.css';
import '../../css/i/izf34abbt.css';
import '../../css/l/ll0_pmbnx.css';
import '../../css/n/nhr00lb1e.css';
import '../../css/y/yx2eldbgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="c2vqpoq4q"/><path class="izf34abbt"/><path class="ll0_pmbnx"/><path class="nhr00lb1e"/><path class="yx2eldbgo"/></g>`,
		"fallback": "matita:calendar-days",
	});
}

export default Component;
