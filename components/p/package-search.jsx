import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/l/ll436v8am.css';
import '../../css/f/fitk5lb2d.css';
import '../../css/m/mmd-j-b3r.css';
import '../../css/h/h1eo0wbab.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGZPSkHcHN" x1="2" x2="22.49" y1="1.5" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGZPSkHcHN)" class="ll436v8am wm-k"/><path stroke="url(#SVGZPSkHcHN)" class="fitk5lb2d wm-s"/><path class="mmd-j-b3r wm-shine"/><path class="h1eo0wbab wm-shine"/></g>`,
		"fallback": "withicons-lunar:package-search",
	});
}

export default Component;
