import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/n/ngsez6b2u.css';
import '../../css/s/s6q2pj1mw.css';
import '../../css/v/vph9-lnbh.css';
import '../../css/r/ralimez-i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGk8DSvdeA" x1="1.5" x2="22.5" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGk8DSvdeA)" class="ngsez6b2u wm-k"/><path class="s6q2pj1mw wm-a"/><path class="vph9-lnbh wm-shine"/><path class="ralimez-i wm-shine"/></g>`,
		"fallback": "withicons-lunar:whistle",
	});
}

export default Component;
