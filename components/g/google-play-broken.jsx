import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pt80wpdns.css';
import '../../css/o/oouuoywxz.css';
import '../../css/d/dwos_jbqr.css';
import '../../css/u/u2pvfg-nm.css';
import '../../css/z/z480w0x1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="pt80wpdns"/><path class="oouuoywxz"/><path class="dwos_jbqr"/><path class="u2pvfg-nm"/><path class="z480w0x1b"/></g>`,
		"fallback": "fmicon:google-play-broken",
	});
}

export default Component;
