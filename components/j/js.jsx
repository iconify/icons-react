import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/o9rxdub1t.css';
import '../../css/t/t-p9tp2hy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="o9rxdub1t"/><path class="t-p9tp2hy"/></g>`,
		"fallback": "fmicon:js",
	});
}

export default Component;
