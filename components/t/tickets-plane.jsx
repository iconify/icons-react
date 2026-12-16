import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/y/yzh9sac5d.css';
import '../../css/i/iw6-my6su.css';
import '../../css/w/wxku98jya.css';
import '../../css/r/rw86e5bap.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGRwbixdCo" x1="0" x2="0" y1="4" y2="20" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVGszODHdmT" x1="1" x2="23" y1="4" y2="20" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGRwbixdCo)" stroke="url(#SVGszODHdmT)" class="wm-k yzh9sac5d"/><path stroke="url(#SVGszODHdmT)" class="iw6-my6su wm-s"/><path class="wm-shine wxku98jya"/><path class="rw86e5bap wm-shine"/></g>`,
		"fallback": "withicons-lunar:tickets-plane",
	});
}

export default Component;
