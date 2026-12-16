import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/r/rqh4u0_zv.css';
import '../../css/i/ixth8-swz.css';
import '../../css/y/y1pi0lk_z.css';
import '../../css/f/fen5rb4tj.css';
import '../../css/q/ql2ruwbul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGmolzGcCV" x1="1" x2="23" y1="1.5" y2="22.49" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path stroke="url(#SVGmolzGcCV)" class="rqh4u0_zv wm-k"/><path fill="url(#SVGmolzGcCV)" class="ixth8-swz wm-a"/><path stroke="url(#SVGmolzGcCV)" class="wm-s y1pi0lk_z"/><path class="fen5rb4tj wm-shine"/><path class="ql2ruwbul wm-shine"/></g>`,
		"fallback": "withicons-lunar:hospital-bed",
	});
}

export default Component;
