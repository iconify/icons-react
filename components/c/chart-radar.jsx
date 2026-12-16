import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/a/a2d4iybjd.css';
import '../../css/w/wauxltfup.css';
import '../../css/e/ea_a0kjuv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGdHg5VdJt" x1="2.5" x2="21.5" y1="2.51" y2="20.75" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path stroke="url(#SVGdHg5VdJt)" class="a2d4iybjd wm-k"/><path class="wauxltfup wm-shine"/><path class="ea_a0kjuv wm-shine"/></g>`,
		"fallback": "withicons-lunar:chart-radar",
	});
}

export default Component;
