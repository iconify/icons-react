import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ehzfdft5k.css';
import '../../css/x/xghmgwbew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ehzfdft5k"/><path class="xghmgwbew"/></g>`,
		"fallback": "fmicon:radar-2",
	});
}

export default Component;
