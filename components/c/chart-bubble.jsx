import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/f/ffthc_bcn.css';
import '../../css/k/k26rp4bti.css';
import '../../css/m/mygm6uu3j.css';
import '../../css/o/ol358e6_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGTzbNrb6Y" x1="2.5" x2="21.5" y1="2.5" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path stroke="url(#SVGTzbNrb6Y)" class="ffthc_bcn wm-k"/><path fill="url(#SVGTzbNrb6Y)" class="k26rp4bti wm-a"/><path class="mygm6uu3j wm-shine"/><path class="ol358e6_v wm-shine"/></g>`,
		"fallback": "withicons-lunar:chart-bubble",
	});
}

export default Component;
