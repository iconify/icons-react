import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/y/y71kbu1iw.css';
import '../../css/m/mutl414hh.css';
import '../../css/j/jp5w9tg5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGj2nBc4qb" x1="2.62" x2="20.75" y1="3.26" y2="21.38" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGj2nBc4qb)" class="wm-k y71kbu1iw"/><path class="mutl414hh wm-shine"/><path class="jp5w9tg5j wm-shine"/></g>`,
		"fallback": "withicons-lunar:surfboard",
	});
}

export default Component;
