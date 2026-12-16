import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/c/caqt9nu7w.css';
import '../../css/x/x6pw09j1l.css';
import '../../css/n/nzoefibql.css';
import '../../css/r/ruzw1j0sa.css';
import '../../css/y/y_cp3nbpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGJgQ2odhO" x1="0" x2="0" y1="2" y2="22.49" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVGKeGqKcCB" x1="2.01" x2="21.99" y1="2" y2="22.49" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGJgQ2odhO)" stroke="url(#SVGKeGqKcCB)" class="caqt9nu7w wm-k"/><path class="wm-shine x6pw09j1l"/><path class="nzoefibql wm-shine"/><path class="ruzw1j0sa wm-shine"/><path class="wm-shine y_cp3nbpx"/></g>`,
		"fallback": "withicons-lunar:arrow-big-down",
	});
}

export default Component;
