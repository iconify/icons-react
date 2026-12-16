import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/u/u879rr_9r.css';
import '../../css/h/hbeftmbqq.css';
import '../../css/m/mnx1a_biy.css';
import '../../css/i/icknizbwg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGaaMaMKbN" x1="0" x2="0" y1="4.5" y2="19.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVGJMscwc1E" x1="1.5" x2="22.5" y1="4.5" y2="19.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGaaMaMKbN)" stroke="url(#SVGJMscwc1E)" class="u879rr_9r wm-k"/><path fill="url(#SVGJMscwc1E)" class="hbeftmbqq wm-a"/><path class="mnx1a_biy wm-shine"/><path class="icknizbwg wm-shine"/></g>`,
		"fallback": "withicons-lunar:trumpet",
	});
}

export default Component;
