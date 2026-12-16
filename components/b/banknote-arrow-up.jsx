import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/m/mqax7s0wx.css';
import '../../css/k/k4ckbpxtr.css';
import '../../css/z/zwzpttbrj.css';
import '../../css/b/bf3uyq84n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGCxwbgdyj" x1="1" x2="23" y1="3" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGCxwbgdyj)" class="mqax7s0wx wm-k"/><path stroke="url(#SVGCxwbgdyj)" class="k4ckbpxtr wm-s"/><path class="wm-shine zwzpttbrj"/><path class="bf3uyq84n wm-shine"/></g>`,
		"fallback": "withicons-lunar:banknote-arrow-up",
	});
}

export default Component;
