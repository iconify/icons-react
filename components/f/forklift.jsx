import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/g/gme66k88v.css';
import '../../css/h/he68dn2ef.css';
import '../../css/q/qybx7xc5u.css';
import '../../css/f/f5nvbgxwh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGqMiEqc8j" x1="2" x2="22.49" y1="2" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGqMiEqc8j)" class="gme66k88v wm-k"/><path class="he68dn2ef wm-a"/><path class="qybx7xc5u wm-shine"/><path class="f5nvbgxwh wm-shine"/></g>`,
		"fallback": "withicons-lunar:forklift",
	});
}

export default Component;
