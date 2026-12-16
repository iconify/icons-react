import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/g/go8ieo00x.css';
import '../../css/m/m3hq8mule.css';
import '../../css/d/d45secc8m.css';
import '../../css/c/cw560hbkt.css';
import '../../css/v/v_cdbsgtu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG9xba5H3C" x1="0" x2="0" y1="1.02" y2="23" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVGicxaEeTV" x1="1.01" x2="23" y1="1.02" y2="23" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVG9xba5H3C)" stroke="url(#SVGicxaEeTV)" class="go8ieo00x wm-k"/><path class="m3hq8mule wm-shine"/><path class="d45secc8m wm-shine"/><path class="cw560hbkt wm-shine"/><path class="v_cdbsgtu wm-shine"/></g>`,
		"fallback": "withicons-lunar:badge-minus",
	});
}

export default Component;
