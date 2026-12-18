import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oiur3-fid.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="oiur3-fid"/><line x1="3" x2="7" y1="8.5" y2="8.5"/><line x1="3" x2="5" y1="12" y2="12"/></g>`,
		"fallback": "nodo:boomerang",
	});
}

export default Component;
