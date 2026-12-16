import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/k/kq-crb8xj.css';
import '../../css/a/a47j7-f8w.css';
import '../../css/s/sa053e80f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG0ACgreeM" x1="0" x2="0" y1="4.5" y2="19.89" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVGfeQPedZM" x1="2.02" x2="22.07" y1="4.5" y2="19.89" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVG0ACgreeM)" stroke="url(#SVGfeQPedZM)" class="kq-crb8xj wm-k"/><path fill="url(#SVGfeQPedZM)" class="a47j7-f8w wm-a"/><path class="sa053e80f wm-shine"/></g>`,
		"fallback": "withicons-lunar:list-video",
	});
}

export default Component;
