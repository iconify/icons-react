import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/r/rcdaw-vig.css';
import '../../css/c/ctbs9gl4q.css';
import '../../css/y/y-1h0fsxw.css';
import '../../css/i/i72jjpb5i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGUulSfbse" x1="0" x2="0" y1="6.5" y2="18" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVG3r4QnbvQ" x1="1.51" x2="22.5" y1="6.5" y2="18" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGUulSfbse)" stroke="url(#SVG3r4QnbvQ)" class="rcdaw-vig wm-k"/><path stroke="url(#SVG3r4QnbvQ)" class="ctbs9gl4q wm-s"/><path class="wm-shine y-1h0fsxw"/><path class="i72jjpb5i wm-shine"/></g>`,
		"fallback": "withicons-lunar:watermelon",
	});
}

export default Component;
