import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/xcf6vebhp.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/z/zw3g1dq2y.css';
import '../../css/n/ny6ukabye.css';
import '../../css/i/ihfok1scz.css';
import '../../css/f/fm8mzvbqi.css';
import '../../css/s/s0z-_cb4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="xcf6vebhp"/><g class="n52mgrb1s"><path class="zw3g1dq2y"/><path class="ny6ukabye"/></g><path class="ihfok1scz"/><g class="n52mgrb1s"><path class="fm8mzvbqi"/><path class="s0z-_cb4g"/></g></g>`,
		"fallback": "fmicon:setting-4-twotone",
	});
}

export default Component;
