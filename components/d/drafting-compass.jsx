import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/u/uwcdhubec.css';
import '../../css/e/eeid4sb0l.css';
import '../../css/g/gob9g0b_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGKwxQqbIe" x1="4.5" x2="19.5" y1="1.5" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path stroke="url(#SVGKwxQqbIe)" class="uwcdhubec wm-k"/><path fill="url(#SVGKwxQqbIe)" class="eeid4sb0l wm-a"/><path class="gob9g0b_b wm-shine"/></g>`,
		"fallback": "withicons-lunar:drafting-compass",
	});
}

export default Component;
