import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/b7p7vlbse.css';
import '../../css/e/ep3emndvi.css';
import '../../css/u/uswrxebns.css';
import '../../css/f/fs34dhbgr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="b7p7vlbse wm-shadow"/><path class="ep3emndvi wm-shadow"/><path class="uswrxebns"/><path class="fs34dhbgr"/></g>`,
		"fallback": "withicons-brutal:sleigh",
	});
}

export default Component;
