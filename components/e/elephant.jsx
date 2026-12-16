import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/k/k3rxv4ljt.css';
import '../../css/q/qio401z-q.css';
import '../../css/f/fznqi93_i.css';
import '../../css/i/ib-u2bcqi.css';
import '../../css/y/yahdn9etc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGb7RsM0QD" x1="2" x2="22.49" y1="4" y2="21.04" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path stroke="url(#SVGb7RsM0QD)" class="k3rxv4ljt wm-k"/><path class="qio401z-q wm-shine"/><path class="fznqi93_i wm-shine"/><path class="ib-u2bcqi wm-shine"/><path class="wm-shine yahdn9etc"/></g>`,
		"fallback": "withicons-lunar:elephant",
	});
}

export default Component;
