import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/e/e00t0eb-g.css';
import '../../css/y/yb3oj1r1e.css';
import '../../css/c/csdvbdcru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><g class="n52mgrb1s"><path class="e00t0eb-g"/><path class="yb3oj1r1e"/></g><path class="csdvbdcru"/></g>`,
		"fallback": "fmicon:logout-twotone",
	});
}

export default Component;
