import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/k/krtc5z1vr.css';
import '../../css/y/yz1nnrb7b.css';
import '../../css/g/gr_b4kbkv.css';
import '../../css/m/m3z8fccjm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGpPAGSxEJ" x1="0" x2="0" y1="2.51" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVG8nqzzc9P" x1="1" x2="22.5" y1="2.51" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGpPAGSxEJ)" stroke="url(#SVG8nqzzc9P)" class="krtc5z1vr wm-k"/><path fill="url(#SVG8nqzzc9P)" class="wm-a yz1nnrb7b"/><path stroke="url(#SVG8nqzzc9P)" class="gr_b4kbkv wm-s"/><path class="m3z8fccjm wm-shine"/></g>`,
		"fallback": "withicons-lunar:monitor-speaker",
	});
}

export default Component;
