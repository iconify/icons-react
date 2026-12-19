import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hamtrzb4a.css';
import '../../css/e/engpfgb-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="hamtrzb4a"/><path class="engpfgb-x"/></g>`,
		"fallback": "fmicon:arrow-right-broken",
	});
}

export default Component;
