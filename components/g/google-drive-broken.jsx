import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dyfqpr-vw.css';
import '../../css/p/p0xz1lbuq.css';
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
		"content": `<g class="j7fmnlb4r"><path class="dyfqpr-vw"/><path class="p0xz1lbuq"/><path class="un-u2eqmf"/><path class="u4d8gmb1m"/></g>`,
		"fallback": "fmicon:google-drive-broken",
	});
}

export default Component;
