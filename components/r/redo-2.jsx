import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/p/ps8xjdb9j.css';
import '../../css/k/kr0dzdw0b.css';
import '../../css/z/z-xoxacwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG3iYLdAFh" x1="0" x2="0" y1="7.01" y2="17.99" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVGlybuBdNy" x1="2" x2="21.49" y1="7.01" y2="17.99" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVG3iYLdAFh)" stroke="url(#SVGlybuBdNy)" class="ps8xjdb9j wm-k"/><path class="kr0dzdw0b wm-shine"/><path class="wm-shine z-xoxacwq"/></g>`,
		"fallback": "withicons-lunar:redo-2",
	});
}

export default Component;
