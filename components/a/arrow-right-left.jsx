import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/v/vh0pihbhn.css';
import '../../css/l/l7jdcac4p.css';
import '../../css/o/oi_k9tbqs.css';
import '../../css/g/goq7y6bmt.css';
import '../../css/c/c6my0ibvs.css';
import '../../css/n/np9ue4dza.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGtl0ZkcFC" x1="10" x2="14" y1="2.52" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="vh0pihbhn wm-k"/><path class="l7jdcac4p wm-deco"/><path fill="url(#SVGtl0ZkcFC)" class="oi_k9tbqs wm-k"/><path class="goq7y6bmt wm-shadow"/><path class="c6my0ibvs wm-shine"/><path class="np9ue4dza wm-shine"/></g>`,
		"fallback": "withicons-valentine:arrow-right-left",
	});
}

export default Component;
