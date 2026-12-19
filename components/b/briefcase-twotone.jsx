import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/ra7y17erk.css';
import '../../css/v/v3dj8ub6j.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/b/bhm3qrbub.css';
import '../../css/j/jvurcyxrq.css';
import '../../css/k/keoec7bvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ra7y17erk"/><path class="v3dj8ub6j"/><g class="n52mgrb1s"><path class="bhm3qrbub"/><path class="jvurcyxrq"/><path class="keoec7bvf"/></g></g>`,
		"fallback": "fmicon:briefcase-twotone",
	});
}

export default Component;
