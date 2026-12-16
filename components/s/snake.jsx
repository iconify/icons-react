import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/u/u0fxr7bbf.css';
import '../../css/x/xeprhnhus.css';
import '../../css/h/h1dtpo9hn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGlR3tQdFy" x1=".5" x2="22" y1="1.45" y2="21.25" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path stroke="url(#SVGlR3tQdFy)" class="u0fxr7bbf wm-k"/><path class="wm-shine xeprhnhus"/><path class="h1dtpo9hn wm-shine"/></g>`,
		"fallback": "withicons-lunar:snake",
	});
}

export default Component;
