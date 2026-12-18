import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dveny7b_q.css';
import '../../css/u/u1d9q2mep.css';
import '../../css/n/nkymz2s0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dveny7b_q"/><path class="u1d9q2mep"/><circle class="nkymz2s0o"/></g>`,
		"fallback": "nodo:arrow-step-out",
	});
}

export default Component;
