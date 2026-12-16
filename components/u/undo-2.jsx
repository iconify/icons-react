import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/k/kgq_7v28x.css';
import '../../css/t/tgscejb2b.css';
import '../../css/v/vd-f36bek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG3iYLdAFh" x1="0" x2="0" y1="7.01" y2="17.99" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVGy9Xqcc1H" x1="2.5" x2="22" y1="7.01" y2="17.99" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVG3iYLdAFh)" stroke="url(#SVGy9Xqcc1H)" class="kgq_7v28x wm-k"/><path class="tgscejb2b wm-shine"/><path class="vd-f36bek wm-shine"/></g>`,
		"fallback": "withicons-lunar:undo-2",
	});
}

export default Component;
