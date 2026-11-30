import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gourn36wf.css';
import '../../css/q/qngq0ab4a.css';
import '../../css/x/x2fl_2yag.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="gourn36wf"/><path class="qngq0ab4a"/><path class="x2fl_2yag"/></g>`,
		"fallback": "kubai-line:doorbell",
	});
}

export default Component;
