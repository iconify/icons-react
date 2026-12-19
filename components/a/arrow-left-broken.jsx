import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/srvh8s5ej.css';
import '../../css/d/dtm7whbqc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="srvh8s5ej"/><path class="dtm7whbqc"/></g>`,
		"fallback": "fmicon:arrow-left-broken",
	});
}

export default Component;
