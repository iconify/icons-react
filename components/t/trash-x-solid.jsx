import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/h/ha5f56b_j.css';
import '../../css/v/vxc7txxst.css';
import '../../css/y/ym8unzy5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="ha5f56b_j"/><path class="vxc7txxst wm-a"/><path class="wm-s ym8unzy5b"/></g>`,
		"fallback": "withicons:trash-x-solid",
	});
}

export default Component;
