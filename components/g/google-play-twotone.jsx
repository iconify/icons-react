import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/vfoqdmy_k.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/p/pt80wpdns.css';
import '../../css/d/dwos_jbqr.css';
import '../../css/u/utccg_bur.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="vfoqdmy_k"/><g class="n52mgrb1s"><path class="pt80wpdns"/><path class="dwos_jbqr"/><path class="utccg_bur"/></g></g>`,
		"fallback": "fmicon:google-play-twotone",
	});
}

export default Component;
