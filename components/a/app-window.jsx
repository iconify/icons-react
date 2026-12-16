import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/xoj7bjbhb.css';
import '../../css/p/pvb1r4bvf.css';
import '../../css/i/iedsuseya.css';
import '../../css/p/pt-g5cctl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow xoj7bjbhb"/><path class="pvb1r4bvf wm-shadow"/><path class="iedsuseya"/><path class="pt-g5cctl"/></g>`,
		"fallback": "withicons-brutal:app-window",
	});
}

export default Component;
