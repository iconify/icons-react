import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rqcdhwbgp.css';
import '../../css/f/fw4id5u1n.css';
import '../../css/d/dz0zfxenq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rqcdhwbgp"/><line x1="3" x2="8.5" y1="12.75" y2="12.75"/><path class="fw4id5u1n"/><path class="dz0zfxenq"/></g>`,
		"fallback": "nodo:api-lock",
	});
}

export default Component;
