import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/c/c-1vltbnw.css';
import '../../css/u/ujx55z7lk.css';
import '../../css/h/haog1lbwb.css';
import '../../css/r/rjg6u35gs.css';
import '../../css/y/y3rb9zbbn.css';
import '../../css/k/ko61mgbsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGQiFM7cOt" cx="7.42" cy="8.08" r="23.51" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="c-1vltbnw wm-shadow"/><path fill="url(#SVGQiFM7cOt)" class="ujx55z7lk wm-k"/><path class="haog1lbwb wm-shine"/><path class="rjg6u35gs wm-deco"/><path fill="url(#SVGDCUexbkg)" class="wm-deco y3rb9zbbn"/><path class="ko61mgbsz wm-deco"/></g>`,
		"fallback": "withicons-rangoli:shoe",
	});
}

export default Component;
