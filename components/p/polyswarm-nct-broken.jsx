import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hurp7bcen.css';
import '../../css/c/cjwqaibhg.css';
import '../../css/i/iiofp8bhq.css';
import '../../css/x/x6l1-9bng.css';
import '../../css/k/kbmd3gbvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="hurp7bcen"/><path class="cjwqaibhg"/><path class="iiofp8bhq"/><path class="x6l1-9bng"/><path class="kbmd3gbvk"/></g>`,
		"fallback": "fmicon:polyswarm-nct-broken",
	});
}

export default Component;
