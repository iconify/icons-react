import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/xcf6vebhp.css';
import '../../css/z/zw3g1dq2y.css';
import '../../css/n/nr8y_9bbm.css';
import '../../css/f/fm8mzvbqi.css';
import '../../css/i/ihfok1scz.css';
import '../../css/s/s0z-_cb4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="xcf6vebhp"/><path class="zw3g1dq2y"/><path class="nr8y_9bbm"/><path class="fm8mzvbqi"/><path class="ihfok1scz"/><path class="s0z-_cb4g"/></g>`,
		"fallback": "fmicon:setting-4-broken",
	});
}

export default Component;
