import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qljrflgbc.css';
import '../../css/s/s8msu2bao.css';
import '../../css/q/qo07h4b6a.css';
import '../../css/e/e8kgytdlg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="qljrflgbc wm-shadow"/><path class="s8msu2bao wm-shadow"/><path class="qo07h4b6a"/><path class="e8kgytdlg"/></g>`,
		"fallback": "withicons-brutal:avatar-tiger",
	});
}

export default Component;
