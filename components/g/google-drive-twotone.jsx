import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/k/kfc5jji9n.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/c/csv5f_bok.css';
import '../../css/u/un-u2eqmf.css';
import '../../css/u/u4d8gmb1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="kfc5jji9n"/><g class="n52mgrb1s"><path class="csv5f_bok"/><path class="un-u2eqmf"/><path class="u4d8gmb1m"/></g></g>`,
		"fallback": "fmicon:google-drive-twotone",
	});
}

export default Component;
