import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/y/ybb9vobkr.css';
import '../../css/c/cm903pb4i.css';
import '../../css/o/odoqm-81u.css';
import '../../css/x/x9kj0ubqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGBfy7GdPQ" x1="0" x2="0" y1="2" y2="21.98" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVG9Ui05qbm" x1="2" x2="21.98" y1="2" y2="21.98" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGBfy7GdPQ)" stroke="url(#SVG9Ui05qbm)" class="wm-k ybb9vobkr"/><path fill="url(#SVG9Ui05qbm)" class="cm903pb4i wm-a"/><path class="odoqm-81u wm-shine"/><path class="wm-shine x9kj0ubqv"/></g>`,
		"fallback": "withicons-lunar:send-to-back",
	});
}

export default Component;
