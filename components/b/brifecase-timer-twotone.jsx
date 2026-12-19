import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/e4b_svf_h.css';
import '../../css/r/ra7y17erk.css';
import '../../css/v/v3dj8ub6j.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/q/qz1tlxbum.css';
import '../../css/e/eojg2sb0b.css';
import '../../css/a/alrx3_9qt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="e4b_svf_h"/><path class="ra7y17erk"/><path class="v3dj8ub6j"/><g class="n52mgrb1s"><path class="qz1tlxbum"/><path class="eojg2sb0b"/><path class="alrx3_9qt"/></g></g>`,
		"fallback": "fmicon:brifecase-timer-twotone",
	});
}

export default Component;
