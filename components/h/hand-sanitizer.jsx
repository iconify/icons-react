import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/r/rjkyvfc0j.css';
import '../../css/l/lwfekcsmz.css';
import '../../css/h/hjj3awbva.css';
import '../../css/p/pzy62kntg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGOvlBRdzU" x1="5.01" x2="19" y1="2.5" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path stroke="url(#SVGOvlBRdzU)" class="rjkyvfc0j wm-k"/><path fill="url(#SVGOvlBRdzU)" class="lwfekcsmz wm-a"/><path class="hjj3awbva wm-shine"/><path class="pzy62kntg wm-shine"/></g>`,
		"fallback": "withicons-lunar:hand-sanitizer",
	});
}

export default Component;
