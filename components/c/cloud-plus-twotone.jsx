import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/sy8xbsbbf.css';
import '../../css/k/kiun1kz0k.css';
import '../../css/q/q-4956bdg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/f/f23fwnjik.css';
import '../../css/t/tr_t_cctu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="sy8xbsbbf"/><path class="kiun1kz0k"/><path class="q-4956bdg"/><g class="n52mgrb1s"><path class="f23fwnjik"/><path class="tr_t_cctu"/></g></g>`,
		"fallback": "fmicon:cloud-plus-twotone",
	});
}

export default Component;
