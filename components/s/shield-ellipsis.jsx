import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/k/khrrm-mxv.css';
import '../../css/r/r-ydv1bcn.css';
import '../../css/w/wqcomh5-q.css';
import '../../css/v/v0ayluabl.css';
import '../../css/h/hph515otm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGjftuteCB" x1="3.5" x2="20.5" y1="1.5" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGjftuteCB)" class="khrrm-mxv wm-k"/><path class="r-ydv1bcn wm-shine"/><path class="wm-shine wqcomh5-q"/><path class="v0ayluabl wm-shine"/><path class="hph515otm wm-shine"/></g>`,
		"fallback": "withicons-lunar:shield-ellipsis",
	});
}

export default Component;
