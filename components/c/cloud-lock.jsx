import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/g/gdea7wb2t.css';
import '../../css/s/s2rb56z-u.css';
import '../../css/u/uy_7blbri.css';
import '../../css/x/xo-djq60q.css';
import '../../css/s/sn4yy5yau.css';
import '../../css/u/u32xae7qx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGQCm3EB2w" x1="1.64" x2="22.44" y1=".87" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGQCm3EB2w)" class="gdea7wb2t wm-k"/><path stroke="url(#SVGQCm3EB2w)" class="s2rb56z-u wm-s"/><path class="uy_7blbri wm-shine"/><path class="wm-shine xo-djq60q"/><path class="sn4yy5yau wm-shine"/><path class="u32xae7qx wm-shine"/></g>`,
		"fallback": "withicons-lunar:cloud-lock",
	});
}

export default Component;
