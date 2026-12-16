import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/d/d-qbebbsz.css';
import '../../css/h/htkar_r1w.css';
import '../../css/o/o9uks_bpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGgrKWkcWz" x1="2.11" x2="21.84" y1="2.16" y2="21.9" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path stroke="url(#SVGgrKWkcWz)" class="d-qbebbsz wm-k"/><path class="htkar_r1w wm-shine"/><path class="o9uks_bpo wm-shine"/></g>`,
		"fallback": "withicons-lunar:leafy-green",
	});
}

export default Component;
